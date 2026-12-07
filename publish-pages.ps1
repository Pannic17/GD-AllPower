param(
    [string]$Message = 'Update All Power website'
)

$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$repository = 'https://github.com/Pannic17/GD-AllPower.git'

function Invoke-GitChecked {
    param([string[]]$GitArguments)
    & git @GitArguments
    if ($LASTEXITCODE -ne 0) { throw "Git failed with exit code $LASTEXITCODE" }
}

Push-Location -LiteralPath $projectRoot
try {
    & npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Website validation failed; nothing was published.' }
} finally {
    Pop-Location
}

# Use an isolated checkout; the source branch is never replaced or force-pushed.
$publishDirectory = Join-Path ([IO.Path]::GetTempPath()) ('all-power-pages-' + [guid]::NewGuid().ToString('N'))
Invoke-GitChecked -GitArguments @('clone', '--branch', 'gh-pages', '--single-branch', $repository, $publishDirectory)
Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'rm', '-r', '-q', '--ignore-unmatch', '--', '.')
Get-ChildItem -LiteralPath (Join-Path $projectRoot 'dist') -Force |
    Copy-Item -Destination $publishDirectory -Recurse -Force
Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'add', '--all')
& git -C $publishDirectory diff --cached --quiet
$diffExitCode = $LASTEXITCODE
if ($diffExitCode -gt 1) { throw 'Cannot inspect staged website changes.' }
if ($diffExitCode -eq 1) {
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'commit', '-m', $Message)
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'push', 'origin', 'gh-pages')
} else {
    Write-Host 'Website is already up to date.'
}
Write-Host 'GitHub Pages: https://pannic17.github.io/GD-AllPower/'
Write-Host "Publishing checkout retained at: $publishDirectory"
