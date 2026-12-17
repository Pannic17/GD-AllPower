param(
    [string]$Message = 'Update All Power website',
    [switch]$Check
)

$ErrorActionPreference = 'Stop'
$repository = 'https://github.com/Pannic17/GD-AllPower.git'

function Invoke-PublishGit {
    & git @args
    if ($LASTEXITCODE -ne 0) { throw "Git failed with exit code $LASTEXITCODE" }
}

Push-Location -LiteralPath $PSScriptRoot
$oldBase = $env:VITE_BASE_PATH
$tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$buildPath = Join-Path $tempRoot ('allpower-release-' + [guid]::NewGuid().ToString('N'))
$created = $false
try {
    if ((Invoke-PublishGit branch --show-current) -ne 'main') { throw 'Publish from main only.' }
    if ((Invoke-PublishGit remote get-url origin) -cne $repository -or
        ((Invoke-PublishGit remote get-url --push --all origin) -join '') -cne $repository) {
        throw 'Unexpected origin. Nothing was published.'
    }
    $sha = Invoke-PublishGit rev-parse HEAD
    if (Invoke-PublishGit status --porcelain) {
        Write-Warning "Publishing committed snapshot $sha only. Local edits are excluded."
    }

    # The temporary clone isolates generated files and the release index from the source checkout.
    New-Item -ItemType Directory -Path $buildPath | Out-Null
    $created = $true
    Invoke-PublishGit clone --quiet --no-checkout --single-branch --branch main -- $PSScriptRoot $buildPath
    Invoke-PublishGit -C $buildPath checkout --quiet --detach $sha
    $env:VITE_BASE_PATH = '/GD-AllPower/'
    Push-Location -LiteralPath $buildPath
    try {
        & npm.cmd ci --prefer-offline --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
        & npm.cmd run build
        if ($LASTEXITCODE -ne 0) { throw 'Website validation failed.' }
    } finally {
        Pop-Location
    }
    $dist = Join-Path $buildPath 'dist'
    if ((Get-Item -LiteralPath $dist).Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw 'Unexpected output directory.'
    }
    if (Test-Path -LiteralPath (Join-Path $dist '.git')) { throw 'Unexpected Git metadata in dist.' }
    foreach ($file in 'index.html','LICENSE.txt','THIRD_PARTY_NOTICES.txt','maps/new-carthage-atlas.png') {
        if ((Get-Item -LiteralPath (Join-Path $dist $file)).Length -le 0) { throw "Empty file: $file" }
    }
    $html = [IO.File]::ReadAllText((Join-Path $dist 'index.html'))
    if ($html -notmatch 'src="/GD-AllPower/assets/') { throw 'Incorrect GitHub Pages asset base.' }
    [IO.File]::WriteAllText((Join-Path $dist 'revision.txt'), "$sha`n", [Text.Encoding]::ASCII)

    # Replace only the disposable clone's index with the exact Pages artifact.
    Invoke-PublishGit -C $buildPath fetch --quiet --no-tags $repository refs/heads/gh-pages
    $parent = Invoke-PublishGit -C $buildPath rev-parse FETCH_HEAD
    $gitDir = Join-Path $buildPath '.git'
    $artifact = @('-C', $dist, "--git-dir=$gitDir", "--work-tree=$dist", '-c', 'core.autocrlf=false')
    Invoke-PublishGit @artifact read-tree --empty
    Invoke-PublishGit @artifact add -f -A -- .
    $tree = Invoke-PublishGit @artifact write-tree
    $release = $parent
    if ($tree -ne (Invoke-PublishGit -C $buildPath rev-parse "$parent^{tree}")) {
        $release = Invoke-PublishGit -C $buildPath commit-tree $tree -p $parent -m $Message
    }
    if ((Invoke-PublishGit rev-parse refs/heads/main) -ne $sha -or
        (Invoke-PublishGit branch --show-current) -ne 'main') { throw 'Source changed during build. Retry.' }
    $push = @('push', '--atomic')
    if ($Check) { $push += '--dry-run' }
    Invoke-PublishGit -C $buildPath @push $repository "${sha}:refs/heads/main" "${release}:refs/heads/gh-pages"
    if ($Check) { Write-Host "Dry run passed for $sha. No remote changes."; return }
    Write-Host "Pushed main $sha and gh-pages $release. Check both deployments independently."
    Write-Host 'Cloudflare: https://gd-allpower.pannic1984.workers.dev/'
    Write-Host 'GitHub Pages: https://pannic17.github.io/GD-AllPower/revision.txt'
} finally {
    $env:VITE_BASE_PATH = $oldBase
    Pop-Location
    if ($created -and (Test-Path -LiteralPath $buildPath)) {
        $resolved = (Resolve-Path -LiteralPath $buildPath).ProviderPath
        if ($resolved -eq $buildPath -and [IO.Path]::GetDirectoryName($resolved) -eq $tempRoot.TrimEnd('\','/') -and
            -not ((Get-Item -LiteralPath $resolved).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
            Remove-Item -LiteralPath $resolved -Force -Recurse
        }
    }
}
