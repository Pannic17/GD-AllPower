# ALL POWER · 美国篇 V5.0

交互式叙事档案与完整剧情文档。故事发生于1963—1972年的架空美国城市New Carthage。

## 版权与使用限制

**© 2026 Pannic17。保留所有权利。本项目采用[专有许可](LICENSE)，公开展示不代表开源或授权复用。**

未经相关权利人事先书面许可，不得复制、再发布、分发、翻译或改编受保护的剧情、人物设定、对白、任务、分支、结局及其他原创内容，也不得将其用于其他游戏、小说、影视等作品；商业和非商业用途均受限制。注明来源不能替代许可。

历史事实、公有领域材料、第三方权利及法定例外不在上述专有权主张范围内。GitHub 服务条款规定的站内查看与 fork 权限仍适用，详情见 LICENSE。网页底部提供完整版权说明，下载的剧情文档也附有版权声明。

- 60个主线任务、21个终章分支、8个尾声候选。
- 54名虚构人物、26条人物关系、43条历史事件映射。
- 序章、七幕、尾声各有独立HTML页面；第七幕为可缩放、可选路线、可点任务的分支图。
- 89个任务均有完整剧情、对白与收束，新增约4.4万字；保留关键词搜索、人物关系、历史映射、领导权更迭、全文阅读与Markdown下载。
- 新增“按故事线阅读”：7条人物／主题线及5条终章路线各有独立页面，提供阶段时间线、连续全文、剧情走向视图和交汇任务跳转。
- 中文界面，响应式布局，键盘操作、减少动态效果和打印样式。

## 打开

直接双击 `dist/ALL_POWER_Interactive.html` 即可离线使用完整交互功能；同目录需保留剧情Markdown，供下载链接使用。也可以打开 `dist/index.html`，并保留其同目录的 `styles.css`、`app.js` 和 `data.js`。

本地预览：

```powershell
python -m http.server 5081 --bind 127.0.0.1 --directory dist
```

然后访问 `http://127.0.0.1:5081/`。

## 内容与文件

| 文件 | 用途 |
|---|---|
| `ALL_POWER_Narrative_Bible_V5.md` | 完整人物职务、剧情、60主线、21分支、8尾声及历史索引 |
| `story-data.json` | 可维护的结构化内容数据，页面组件不硬编码剧情 |
| `dist/index.html` | 交互网页入口 |
| `dist/storylines.html` | 按故事线阅读目录 |
| `dist/storyline-*.html` | 7条人物与主题线的独立页面 |
| `dist/route-r1.html`—`dist/route-r5.html` | 5条终章路线的独立页面，包含共用前情、专属分支、M60及尾声候选 |
| `content/storylines.json` | 每条线的阶段、顺序、人物、衔接说明及最终去向 |
| `docs/storylines/*.md` | 自动生成的故事线与路线阅读文档 |
| `dist/storylines.js` | 故事线阅读视图与交汇导航 |
| `dist/app.js` | 导航、检索、筛选、关系图与详情逻辑 |
| `dist/styles.css` | 档案视觉、手机布局与打印样式 |
| `content/narrative-expansion.json` | 89个任务的逐项剧情扩写，包含连续叙事、对白、收束 |
| `docs/chapters/*.md` | 自动生成的9篇独立章节文档 |
| `dist/prologue.html`、`dist/act-1.html`—`dist/act-7.html`、`dist/epilogue.html` | 真实独立篇章页面，可直接打开或收藏 |
| `build.mjs` | 校验索引与剧情完整性，生成分幕页面、章节文档、完整文档附录及单文件网页 |
| `.openai/hosting.json` | Sites项目标识与静态目录 |

原版设定与索引维护于 `story-data.json`，逐任务扩写维护于 `content/narrative-expansion.json`。完整剧情附录与 `docs/chapters` 为自动生成内容，修改扩写后运行：

```powershell
node build.mjs
```

该操作校验60/21/8数量、稳定ID及关联索引，更新 `dist/data.js`、网页内的全文、下载副本和单文件网页。无需安装依赖。

## 固定设定与创作边界

Simone为非裔美国跨性别女性，所有路线存活，不直接继承Trey的最高精神领袖地位。Robert在Two Lines后留城，Trey死后第二次领导，组织覆灭后才赴好莱坞做编剧。

游戏人物、游戏职务与责任链均为虚构或综合改编。历史实际年份、剧情移置、史实核对链接和待核验参考分列。好莱坞编剧不是Bobby Seale的真实归宿；Blackwood轰炸不是1969年的真实联邦军事事件；塔斯基吉不是主动感染实验。

21个终章分支分属五条互斥路线，并非单次全部经历。8个尾声是候选记录；法律处境与社会身份可组合。未编造分支数值门槛，未补定凶手或总统知情程度。

本项目于2026-12-07依据用户提供的最终V5.0及补齐内容整理。新增B01—B21稳定索引、分支中文译名、关系和直接任务关联用于查阅，不替代尚未确定的剧本细节。

## 本次扩写依据

参考用户给出的共享V1.0叙事方式，以及已读取的V4.0与V5.0内容。新增连续场景和对白是本次创作草案，并非对V1.0—V4.0全部原文的逐字恢复。旧版Elijah、Marcus X、1971年终章及Simone可能死亡等内容不覆盖最新V5.0。

网页保留本地离线用法，并按用户于2026-12-07的要求配置 GitHub Pages。

## 按故事线阅读

从 `dist/storylines.html` 打开七条人物／主题线：Simone与四位领导人、Vivian与Caldwell、Franklin与O’Connor、Robert与Harrington、Leon与Hargrove、Simone与Bellandi家族、Trey与Hale。每条线按阶段串联原有完整任务，通过同一任务下方的交汇链接可切到其他线的对应位置。

五条终章路线各自从M55—M59的共用前情开始，接本路线专属分支，汇入M60与尾声。人物线允许交叉，终章五路线互斥；候选尾声按条件选择或组合。单文件网页也包含这些阅读视图。

修改阅读编排请维护 `content/storylines.json`，修改任务正文仍维护 `content/narrative-expansion.json`，然后运行 `node build.mjs`。生成文档不需要手动重复修改。

## GitHub Pages

远端仓库：https://github.com/Pannic17/GD-AllPower

发布入口：https://pannic17.github.io/GD-AllPower/

发布源为 `gh-pages` 分支根目录，使用 GitHub Pages 的分支发布方式。`main` 保留完整源码，`gh-pages` 仅放生成的网站内容。账号的 GitHub Actions 因账单问题无法启动，因此不依赖自有 Actions 工作流发布；首次分支发布已于2026-12-07验证成功。

修改内容后，在项目目录运行以下命令即可校验、生成并更新网站：

```powershell
.\publish-pages.ps1 -Message 'Update All Power website'
```

发布脚本在临时目录检出 `gh-pages`，仅更新发布分支，不强制推送、不覆盖源码分支；保留临时检出供排查。源码变更仍需另行提交到 `main`。`.github/workflows/pages.yml` 仅保留手动校验入口，待账号恢复后可使用。

网页路径采用相对地址，支持项目子路径；源码、内容文件与构建工具不作为网站根目录发布。
