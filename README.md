# ALL POWER · 美国篇 V5.0

采用 **Vue 3 + Vite + TypeScript + Vue Router** 的交互式叙事档案。故事发生于1963—1972年的架空美国城市New Carthage。

在线阅读：[ALL POWER](https://pannic17.github.io/GD-AllPower/)

## 版权与使用限制

**© 2026 Pannic17。保留所有权利。本项目采用[专有许可](LICENSE)，公开展示不代表开源或授权复用。**

未经相关权利人事先书面许可，不得复制、再发布、分发、翻译或改编受保护的剧情、人物设定、对白、任务、分支、结局及其他原创内容，也不得将其用于其他游戏、小说、影视等作品；商业和非商业用途均受限制。注明来源不能替代许可。

历史事实、公有领域材料、第三方权利及法定例外不在上述专有权主张范围内。GitHub 服务条款规定的站内查看与 fork 权限仍适用，详情见 LICENSE。网页底部提供完整版权说明，下载的剧情文档也附有版权声明。

## 开发与构建

需要Node.js 22.12或更高版本。

```powershell
npm ci
npm run dev
```

打开终端显示的 `/GD-AllPower/` 地址。正式构建与验证：

```powershell
npm run build
npm test
npm run preview
```

Vite版使用开发／预览服务运行；旧的双击单文件方式已由应用入口取代。章节、故事线和终章路线均有独立路由，可直接打开、刷新、收藏和分享。旧HTML页面地址会跳转到对应新页面。

## 内容与功能

- 60个主线任务、21个互斥终章分支、8个候选尾声；89个任务均保留完整剧情、对白与收束。
- 序章、七幕、尾声，以及七条人物／主题线和五条终章路线各有独立地址。
- 第七幕保留可缩放、可选路线、可用键盘操作的分支图。
- 任务检索、篇章／人物／历史筛选；筛选条件存于网址，刷新后恢复。
- C2其他势力采用十项封面目录、侧栏子菜单和独立详情页；每页先人物、职位与人设，再内部职责及自动滚动明信片，历史主题按内容组织。哥伦比亚州政府保持一组，州警和县警以内部职责简述出现。
- 人物职务、58名虚构人物、45条人物关系、43条历史映射及领导权更迭。
- 任务、人物与历史详情支持网址直达；故事线可切换全文／剧情走向并跳到交汇任务。
- 完整Markdown下载、打印、响应式页面、专有许可和第三方许可入口。

- C1党派介绍：黑豹解放党的政治主张、12名党内人物的职务与职责、六项生存计划、四条内部路线、六段历程与Blackwood关键转折，以及历史／虚构对照和独立Markdown下载。
- [C3彩虹联盟](https://pannic17.github.io/GD-AllPower/#/rainbow-coalition)：八类社区与协作网络、十一位相关人物、八段联盟历程、五条互斥终章预览和历史人物映射；配三张专属原创概念图及完整设定下载。游戏UPF与1969年芝加哥历史原型分开说明。
- 人物分为九组；家庭与亲友肖像使用暖灰棕背景，社会与关联组织使用墨绿背景，网页卡片保持统一炭黑。

## 内容维护

| 文件 | 用途 |
|---|---|
| `story-data.json` | 原版V5.0设定、人物职务、任务索引、历史映射与关系 |
| `content/narrative-expansion.json` | 逐任务剧情、对白、收束 |
| `content/factions.json` | 九类势力及州县警附属机构的完整资料与关联索引 |
| `docs/Factions_Atlas.md` | 自动生成的其他势力下载文档 |
| `content/parties.json` | 党派与组织补全草案、原始资料引用和概念图 |
| `docs/Party_Atlas.md` | 自动生成的完整党派设定文档 |
| `content/rainbow-coalition.json`、`content/rainbow-art.json` | C3彩虹联盟正文、社区选择、人物、历程、历史来源与专属配图 |
| `docs/Rainbow_Coalition.md` | 自动生成的完整联盟设定文档 |
| `docs/Rainbow_Coalition_Sources.md`、`docs/Rainbow_Art_Prompts.md` | 旧对话与现行设定的取舍、历史核对及配图提示词 |
| `docs/FOUNDATIONS.md` | 前序对话整理、版本取舍及现行设计基线 |
| `docs/GAMEPLAY_SYSTEMS.md` | 金钱、关系、声望、通缉、监视、司法与建设系统讨论稿 |
| `content/storylines.json` | 七条故事线的阶段、任务顺序及交汇关系 |
| `src/` | TypeScript、Vue组件、路由、复用组件及样式 |
| `scripts/generate-content.mjs` | 校验并生成数据与剧情文档 |
| `ALL_POWER_Narrative_Bible_V5.md` | 完整叙事文档，扩写附录由生成器维护 |
| `docs/chapters/`、`docs/storylines/` | 自动生成的分幕、分线文档 |
| `tests/archive.test.ts` | 路由与关键交互验证 |
| `docs/FRONTEND.md` | 路由、架构、维护与发布说明 |

修改剧情后运行`npm run build`，会校验60/21/8、关联ID、每项剧情完整性和TypeScript，再生成发布目录。无需手动修改生成结果。

## 固定设定与创作边界

Simone为非裔美国跨性别女性，所有路线存活，不直接继承Trey的最高精神领袖地位。Robert在Two Lines后留城，Trey死后第二次领导，组织覆灭后才赴好莱坞做编剧。

游戏人物、游戏职务与责任链均为虚构或综合改编。历史实际年份、剧情移置、来源链接和待核验参考分列。好莱坞编剧不是Bobby Seale的真实归宿；Blackwood轰炸不是1969年的真实联邦军事事件；塔斯基吉不是主动感染实验。

21个终章分支属于五条互斥路线；8个尾声为候选记录，法律处境与社会身份可组合。路线数值门槛、Trey凶手、总统知情程度等仍未定案。

参考用户提供的V1.0叙事方式，以及已读取的V4.0、V5.0内容；新增连续场景与对白为扩写草案，并非旧版全文的逐字恢复。旧版Elijah、Marcus X、1971年终章及Simone可能死亡等内容不覆盖最新V5.0。

## 同步发布到 Cloudflare 和 GitHub Pages

[源码仓库](https://github.com/Pannic17/GD-AllPower)暂时保持公开。[Cloudflare](https://gd-allpower.pannic1984.workers.dev/)从 `main` 构建并使用根路径 `/`，[GitHub Pages](https://pannic17.github.io/GD-AllPower/)从 `gh-pages` 根目录发布并使用 `/GD-AllPower/`。两站都使用 Hash 路由。

先将准备发布的改动提交到本地 `main`。在仓库根目录运行第一条命令可预检，第二条命令正式发布。

```powershell
.\publish-pages.ps1 -Check
.\publish-pages.ps1 -Message 'Update All Power website'
```

脚本在隔离目录构建当前提交，排除未提交的修改，验证入口路径、地图及许可文件，并写入 `revision.txt`。它使用 `git push --atomic` 一次更新两个分支。只推送 `main` 会使 GitHub Pages 落后。手动 GitHub Actions 工作流仅用于校验。

两平台各自完成上线。核对 Cloudflare 的生产部署对应本次 `main` 提交，并将 [GitHub Pages 版本](https://pannic17.github.io/GD-AllPower/revision.txt)与 `git rev-parse HEAD` 比较。两站都应检查首页、地图和文档下载。若推送失败，先核对远端分支并解决冲突，再执行发布脚本。若只有平台构建失败，在该平台重试对应构建。

## 城市、地区与地图

- [城市介绍](https://pannic17.github.io/GD-AllPower/#/city)：城市生活、权力结构与六个年代阶段。
- [地区介绍](https://pannic17.github.io/GD-AllPower/#/districts)：八个独立地区档案，包含景观、日常、矛盾、人物、故事线、设施与任务证据。
- [城市地图](https://pannic17.github.io/GD-AllPower/#/map)：生成式城市底图，叠加可点击地区、设施筛选、年代标注和缩放；可切换结构示意图。

城市源数据维护于`content/city.json`；模拟地图原图为`public/maps/new-carthage-atlas.png`；生成提示词和资产说明见`docs/assets/New_Carthage_Map_Prompt.md`。本次使用内置图像生成工具，未使用API脚本。`docs/City_Atlas.md`及网站下载副本由构建器生成。新地理方位、区域边界和设施落点为规划草案，页面区分明确地点与主题关联，不改变原版剧情定案或历史映射。

## 场景概念图与图像叙事

城市首页、地区目录与八个地区页采用大幅首屏、倾斜明信片、错落图片卡片与短标题编排。参考GTA VI官网的地区展示节奏，保留ALL POWER的复古工业城市背景和A—N导航。九张图片均为内置图像生成工具制作的原创概念，位于`public/concepts/`，提示词与来源说明见`docs/CONCEPT_ART_PROMPTS.md`。不使用Rockstar截图或角色素材。

点击场景图片可进入画廊，支持上一张／下一张、左右方向键、Escape关闭；下方图片延迟加载。图中人物为环境角色，不是核心角色造型定案。Blackwood图表现1969年毁坏之前的社区繁荣；新增场景图不改变现有任务、年代分流或人物固定设定。

## 人物档案、关系与历史人物

人物目录位于地图后的D栏，关系图及逐条说明整合到每个人物档案中；E为党派介绍，F为其他势力，其余栏目顺延为G—M。

- `/characters`：59张生成式肖像，按九类组织与社会群体分组，可搜索和筛选重点人物。
- `/characters/simone-carter` 等：59个人物独立地址，35位重点人物扩写，分列背景、动机、矛盾、关联任务、关系与真实原型。
- 每个人物地址的`#relationships`部分保留与本人相关的原版关系，支持类型／关联群体／关键词筛选、键盘图谱与关联人物跳转。原26条关系及Audrey新增3条联系均保留，没有固定连线的人物显示资料状态。旧`/relationships`书签只作跳转，不再渲染独立页面。
- 任务全文及详情内可展开真实历史人物简介、改编边界与来源；历史页另有42名真实人物的可检索索引。
- `content/people.json`保存虚构人物扩写和肖像元数据，`content/historical-people.json`保存真实人物资料与任务背景映射。
- `public/portraits/`为54张网页WebP，选定原始PNG在本地`art/portraits/`（忽略Git）；内置图像生成与背景编辑提示词见`docs/assets/Character_Portrait_Prompts.md`。
- 肖像画面背景按群体分色；网页卡片与信息区保持统一炭黑主题。
- `docs/People_Atlas.md`与网站下载的`ALL_POWER_People_Atlas.md`由构建生成，不改动原版60/21/8任务与43条事件索引。新增背景及外观为创作草案，V5.0固定设定优先。

## 主角优先的人物阅读

人物目录以Simone Carter的独立首屏开场，搭配专属便装肖像及街头、社区工作和私人时间三张场景图。她不在下方党内人物中重复出现；搜索和群体筛选仍覆盖全部54人。其他分组依次为黑豹党、家庭与亲友、社会与关联组织、地方政治势力、FBI和警察、州政府与地方司法、联邦政府、公共卫生及资本。

content/simone.json维护主角展示文案及四张图；图片和提示词见docs/assets/Simone_Character_Art_Prompts.md。FBI从联邦政府中拆出为独立阅读分组，O'Connor仍保留党内公开身份。

Audrey的关系网络：与Trey长期思想交流，与Robert密切合作处理司法及组织责任，与Vivian形成大学师友联系。L27—L29在双方人物页展示，背景、相关任务和下载文档同步；Audrey保有独立身份。

## 其他势力

C2其他势力提供十组目录及独立详情：Bellandi家族、黑人建制派网络、FBI、NCPD、学校与教育、医学机构与社区医生、联邦政府、哥伦比亚州政府、工业金融资本、独立社会组织与联合阵线。支持搜索、类型筛选及侧栏子菜单，详情介绍人物职责、目标资源、权力边界、剧情阶段和相互联系，可下载同一内容的Markdown合集。

十组势力页面使用20张原创场景图，保存于public/factions/；原图在本地art/factions。州警与县警原有四张图及详细资料保留作参考存档，画廊元数据仍收录全部24张图。生成提示词和逐图记录见docs/assets/Faction_Art_Prompts.md与docs/assets/Police_Art_Prompts.md。

领导权更迭及完整人物任务归属表位于党派介绍的#leadership；G基础设定独立位于/overview，包含九项配图设定、关联阅读链接、尚待确定事项与反派收束。A恢复为城市介绍；旧/leadership与/city#story-settings保留兼容跳转。

2026-12-08势力层级更新：州警与县警不再递归展开整套档案，只在哥伦比亚州政府的内部职责中保留一段说明与人物链接，旧机构和历史锚点继续有效。人物档案仍将FBI和各级警察统一在FBI和警察分区。

逐幕主题图集：序章、七幕与尾声共9组30张原创概念图，普通篇章每组三张，第七幕含共同前奏和五条互斥路线。逐幕概览每幕配一张明信片封面和简介，完整图组在章节详情中展示并可放大，路线图组随分支选择切换；完整资产映射见docs/Chapter_Art_Atlas.md。

不同故事线主题图集：七条故事线各有三张专属原创概念图，共21张，不复用逐幕或势力图片。不同故事线概览每线配一张明信片封面，图片与简介左右交错；各详情页集中展示图组、关联阅读阶段和完整剧情，支持图片放大与键盘浏览。元数据见content/storyline-art.json，网页资产在public/storylines/，本地原始PNG在art/storylines/。图集见docs/Storyline_Art_Atlas.md，内置生成工具的完整提示词见docs/assets/Storyline_Art_Prompts.md。

## 基础文档与聊天资料

FOUNDATIONS与GAMEPLAY_SYSTEMS由构建完整纳入主Narrative Bible，基础设定页提供锚点，完整文档页提供独立下载。资源机制仍为讨论稿，不更改60/21/8任务及任何固定人物命运；路线数值阈值仍待确定。

原始聊天只保存在本地references/chatgpt-local，README为索引；包含读取接口返回的5组问答、V1.0共享回复完整可见正文及用户补充的V5后半部。三条长回复有明确截断标记，V2及更早未返回部分仍缺失。该目录忽略Git，不复制进网站，不把推理或内部工具记录加入原文档案。

## 分级导航与主角介绍

侧栏按A游戏设定、B人物档案、C势力介绍、D剧情介绍、E资料参考分组，14项二级入口由src/data/navigation.ts维护；组标题可收起，D1内保留罗马数字章节快捷入口。手机端以浏览栏目按钮展开，选页后收起。

B1主角介绍为/protagonist，完整展示Simone身份、背景、性格、行动职责、七阶段成长与现有四张图，人物关系仍在页面最后。B2角色档案只列其他58名角色。旧Simone地址与关系锚点保留跳转；完整人物总数59不变。主角资料维护于content/simone.json，独立文档由scripts/generate-protagonist.mjs生成至docs/Protagonist_Atlas.md及网站下载；新增背景明确为创作扩写。

## 主角视觉设计与持续出图

后续生成Simone图片，先读[主角视觉设计规范](docs/Simone_Character_Design.md)，附上现行Afro专属肖像，按文档的身份固定段与场景段制作。文档包含四张参考、脸部/发型/眼镜规范、跨年代年龄、三类服装、可复用中英文提示词和验收表；原始提示词另见[四图生成记录](docs/assets/Simone_Character_Art_Prompts.md)。

## 主角专页的展示层

/protagonist采用独立的大标题、明信片图列与滚动展开阅读。content/simone-page.json维护页首、三段生活篇章和收束文案；完整背景资料继续来自content/simone.json。主角专页不显示关联任务，在页面最后展示明确的私人关系与党务关联，排除公职、政商和警方接触；完整任务归属和全局关系数据不因展示筛选而删除。动效尊重减少动态效果设置，所有文字保持水平。

主角完整档案现默认展开。宽屏以内容网格利用档案完整宽度，手机按单列阅读；可手动收起再展开，正文和既有锚点均保留。主角页仍不列任务，页末仍展示九人私人及党务关系。

Clarence与BCPC以独立黑人建制派网络出现，与Bellandi家族密切政治合作而不隶属。人物目录统一为地方政治势力，底层归属分别维护，支持后续增加黑人建制派角色；M04先接触Clarence、M21引介家族的顺序保留。
