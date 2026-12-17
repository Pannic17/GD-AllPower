# 前端结构与维护

网页采用 Vue 3、Vite、TypeScript 和 Vue Router；专有许可继续覆盖项目原创内容，第三方依赖保留自身许可。

## 命令

```powershell
npm ci
npm run dev
npm run build
npm test
npm run preview
```

`dev` 与 `build` 都会先生成叙事数据及下载文档；`build` 同时执行严格 TypeScript 检查。开发时默认访问终端显示的 `/GD-AllPower/` 地址。

## 数据与页面

- `story-data.json`：V5.0固定设定、64主线、21互斥分支、8候选尾声、人物、关系与历史事件卷宗（含史实、出处与任务映射）。
- `content/narrative-expansion.json`：93个候选任务的完整剧情、对白和收束。
- `content/storylines.json`：七条人物／主题线的阅读顺序、阶段与交汇关系。
- `scripts/generate-content.mjs`：校验数量和关联，生成完整剧情文档、分幕与分线文档、前端JSON及下载资源。
- `src/types/narrative.ts`：叙事数据类型。
- `src/data/archive.ts`：数据访问、篇章地址和静态资源地址。
- `src/router/index.ts`：懒加载路由、合法编号校验、标题与滚动行为。
- `src/views/`：各栏目路由页面；动态篇章、故事线和路线共用组件模板但拥有独立地址。
- `src/components/`：全文任务、关系详情、分支图、章节导航等复用组件。
- `src/composables/`：网址筛选状态及详情状态。
- `src/generated/`、`public`中的文档副本、`dist/`为生成结果，不手动修改。

## 路由

GitHub Pages没有应用路由回退规则，因此采用Hash路由：

| 路径 | 用途 |
|---|---|
| `/#/chapters` | 逐幕剧情目录 |
| `/#/chapters/prologue`、`/#/chapters/act-1`—`act-7`、`/#/chapters/epilogue` | 独立篇章 |
| `/#/storylines`、`/#/storylines/betrayal`等 | 故事线目录和独立故事线 |
| `/#/routes/r1`—`r5` | 五条互斥终章路线 |
| `/#/missions`、`/#/characters`、`/#/history` | 可检索任务、人物、历史映射 |
| `/#/overview`、`/#/parties#leadership`、`/#/endings` | 固定设定、权力变化、尾声 |
| `/#/document`、`/#/license` | 完整文档与专有许可 |

任务筛选使用查询参数，例如 `/#/missions?act=VI&q=O%E2%80%99Connor`。`mission`、`character`、`history`参数打开对应详情，可分享、刷新、前进及后退。人物筛选使用`person`参数，历史筛选使用`event`参数，避免与详情参数冲突。

故事线内任务使用路由片段，例如 `/#/storylines/betrayal#M38`。`mode=outline`切换剧情走向视图。不存在的章节、故事线与路线显示404页面，不悄悄替换为其他内容。

构建会为旧的`act-7.html`、`storyline-*.html`、`route-*.html`等生成跳转页；旧`index.html#mission/M57`等书签在启动时转为新路由。旧单文件入口现在跳转到应用，Vite版通过开发或预览服务运行，不再以双击HTML作为离线运行方式。

## 发布

默认资源前缀为`/GD-AllPower/`。如部署到其他路径，在构建时设置`VITE_BASE_PATH`，例如根域部署为`/`。资源链接统一经过Vite基础路径处理。

先提交到本地 `main`，再运行 `publish-pages.ps1`。脚本从同一个提交生成 GitHub Pages 产物，一次推送 `main` 和 `gh-pages`。Cloudflare Workers 从 `main` 以 `VITE_BASE_PATH=/` 构建，直接发布 `dist`。GitHub Pages 使用 `/GD-AllPower/`。两平台的构建和访问结果须分别确认，具体命令见 [README](../README.md)。

自动测试覆盖：动态地址、旧链接兼容、无效地址、网址筛选恢复、详情直达、分支选择、全文／走向切换、交汇导航、历史边界与专有许可展示。

## 依赖维护

`package-lock.json`固定安装结果。`package.json`为测试工具传递依赖`glob`与`minimatch`指定了已修复的版本，保持Node.js 22.12兼容；更新测试工具后，先核对上游版本与`npm audit`结果，再决定是否移除覆盖。当前依赖检查为0项已知漏洞。

## 城市图志模块

`content/city.json`保存城市文案、八个地区、六个年代、十五个设施节点与逐条地点证据。`scripts/generate-city.mjs`检查角色／故事线／任务引用、地图坐标与状态，并生成`docs/City_Atlas.md`和可下载副本。地图原图随`public/maps`发布，采用内置图像生成结果，说明及提示词位于`docs/assets`。

路由为`/city`、`/districts`、`/districts/:slug`及`/map`。地图的`district`、`era`、`layer`、`category`查询参数支持刷新恢复。地图组件使用SVG叠加原图，地区和设施同时提供鼠标、触摸与键盘入口，名称列表可替代图形操作。原图为综合空间草案，年代切换仅改变地区状态标注，不把互斥终章合为一条固定城市历史。

## 介绍页视觉与概念画廊

`content/city.json`中的`art`记录图片路径、替代文本、年代及说明；各地区的`accent`保留为历史设计数据，页面目前使用统一暗红强调色。`PlaceHero.vue`提供大幅首屏，`ConceptImage.vue`提供可放大的明信片图片，`ConceptLightbox.vue`与`useConceptGallery.ts`通过src/data/gallery.ts统一管理九张城市图与四张党派图的键盘切换与关闭。路由切换会关闭画廊，缩略图片使用延迟加载。`styles/places.css`管理城市、地区与地图的图像叙事布局；全站颜色由`styles/theme.css`统一。

构建器验证图片路径、唯一ID和PNG文件签名，并在城市图志中列出九张图的元数据。提示词见`docs/CONCEPT_ART_PROMPTS.md`；素材位于`public/concepts/`，必须随Pages发布。维护新图片时同步修改替代文本与概念场景年代，避免将图片氛围当作任务发生日期或人物造型定案。

## 人物模块

`src/data/people.ts`访问独立虚构档案与真实人物资料，不把历史职务混入角色事实。`CharacterView.vue`复用58个合法slug，路由守卫拒绝未知人物。`CharacterRelations.vue`在各人物页面中渲染本人的关系图与完整记录，以relationType、relationFaction、relationQ保存筛选。旧/relationships按person编号跳转人物页的#relationships；all或无效编号跳转人物目录，不再有独立关系页。`MissionHistoricalPeople.vue`按角色与历史事件分别解释参照关系。

`generate-people.mjs`验证58份档案、唯一slug、完整WebP和历史引用，再生成人物图志。新增网页肖像需同步`content/people.json`与`public/portraits/`；全部底图来自内置image_gen。`prepare-portraits.mjs`只做网页格式优化及本地原图归档，背景创作使用图像生成编辑工具。网页卡片不随派系改变底色。

## 党派与组织模块

content/parties.json保存PLP组织介绍、补全草案、历史对照和四张组织概念图。/parties位于E栏，line=C02等查询参数保存当前党内路线；局部章节使用网址片段定位。generate-parties.mjs验证关联任务、人物和WebP图片，生成docs/Party_Atlas.md及公开下载副本。组织图位于public/organizations，原始生成记录见docs/assets/Party_Concept_Art_Prompts.md。

人物分组新增family：C14、C15、C16；movements保留九名独立盟友，显示为“社会与关联组织”。分类用于阅读，不等于党籍、血缘或政治命令链。肖像背景分色，卡片维持统一主题。

## 主角首屏与分组排序

SimoneSpotlight.vue在目录首屏和C05档案复用专属肖像，SimoneGallery.vue展示三张生活场景，独立档案增加场景文字。主角匹配当前搜索／筛选时独立展示，其他分组排除C05以避免重复；此时54人，2026-12-08扩充后为58人。src/data/gallery.ts在原有13张图后追加四张主角图，支持键盘浏览。

人物顺序由content/people.json的factions数组决定；FBI单独使用fbi，联邦政府只保留总统、联邦司法与联邦军事人物。prepare-portraits.mjs从人物资料读取当前文件名，旧版肖像保留；C05专属肖像宽1000，其他肖像宽768。生成器检查四张主角图并将主角置于下载文档最前。

人物关系在CharacterView.vue页面最后作为完整章节呈现，位于背景、剧情轨迹与历史参照之后，图中鼠标或键盘选择关联人物会进入其档案的关系章节，清空此前人物的局部筛选。所有关系筛选只匹配当前人物；群体筛选依据另一端人物的分组。Simone首屏、人物详情弹窗及个人页快捷入口均跳转该章节。

## 其他势力（同页阅读）

/factions为F栏唯一页面，content/factions.json保存十一类势力的完整介绍、内部职责、资源、目标、权力边界、剧情阶段、人物及势力联系。q与kind查询参数保存搜索／分类，#faction-bellandi等片段在页内定位；跨势力链接清除筛选后跳至对应章节，不创建独立详情路由。人物链接和任务详情复用既有入口。

generate-factions.mjs验证人物、任务、终章路线、势力互链与十六张专属WebP场景图，生成docs/Factions_Atlas.md与下载副本。专属场景图存于public/factions/，每类两张，统一加入现有键盘画廊；提示词见docs/assets/Faction_Art_Prompts.md。图片不复用城市图，建筑为环境草案，机构内部职责补充为草案；当前58人、45条人物关系，64/21/8任务结构不变。

## 历史人物说明

2026-12-07用户要求：历史人物简介写成一段，适度扩展与游戏相关的背景。content/historical-people.json的42位真实人物各有约三至四句，包含身份、相关活动或事件、游戏中的参照关系；boundary另列改编边界，sources保留可核查资料。任务详情、人物个人页、历史索引与人物下载文档共用同一份说明，不为凑长度补写未证实的个人经历，也不把架空罪责转归真实人物。

2026-12-07最新页面结构：A城市介绍；F其他势力之后为G基础设定（/overview），九项规则直接读取archive.fixedRules，配图与关联入口由src/data/settings.ts提供；尚待确定事项与全部反派收束同时保留。E党派介绍继续包含LeadershipSection及全部人物任务归属。/city#story-settings兼容跳转/overview#story-settings，/leadership仍跳转党派章节。侧栏连续编号A—M。

2026-12-07其他势力历史背景扩写：content/factions.json的history为每类势力保存三组真实历史／游戏联系对照，共24组，包含年代、任务、虚构角色、真实人物与逐节资料来源。FactionHistory.vue全篇同页呈现，检索覆盖新增正文；生成器检查关联与来源并同步Factions_Atlas下载文档。历史参照不变更既有任务或角色事实。

2026-12-07其他势力视觉调整：entry.color保存代表色名称与十六进制值，FactionsView将其限定到--institution-color，用于导航圆点、标题色签、章节顶线与图片底边，不覆盖主题accent或卡片底色。两组图文分别采用左图右文、左文右图；700px以下保持图片在上且不隐藏说明。颜色元数据同步下载文档。

2026-12-07新增第10项确定设定：历史改编与现实尺度。story-data.json保存全文，基础设定配图卡片及完整剧情下载文档同步；settingGuides补充对应配图及历史／势力／章节链接。固定项数量从archive.fixedRules动态显示，不再写死九项。创作原则的定稿记录见SETTING_DECISIONS.md。

2026-12-07其他势力移除faction-color-label及颜色名称文案，继续通过--institution-color呈现章节分隔线、图片底边及导航圆点。color名称保留在数据中供设计与文档维护，页面不朗读或显示颜色说明。

2026-12-08基础设定头图布局修正：App.vue的place-editorial路由范围包含/overview，与/city及/parties共用全宽main和PlaceHero样式；正文内边距由place-inner负责，不在头图外层重复添加。

2026-12-08警务扩展：人物58、关系45，其他势力11类及22张场景图。FBI与警察阅读组包含fbi、ncpd、county-police、state-police独立条目；人物目录同样分别分组，C36从state移至ncpd。四位新人物及Brennan拥有完整个人页，关系仍位于页末。新增剧情写入原有20个任务，任务数量及主角固定事实不变；人物与势力统计动态读取数据。警务图片记录见assets/Police_Art_Prompts.md。

## 公共旗帜

content/city.json的symbols保存两面旗的图、寓意、配色和现实参考；CitySymbols.vue在/city#civic-symbols展示，提供标准图及SVG/PNG下载。public/flags保存900×600 SVG与1800×1200 PNG；generate-city.mjs验证两面旗的路径与尺寸并同步城市图志。原始创作与引用见docs/assets/Civic_Flag_Design.md。

人物目录使用people.directoryGroups分组及筛选，directoryGroupFor兼容机构旧查询并返回合并后的目录类别。人物factionId继续作为机构归属供势力关联与关系筛选使用；人物图志与网页使用相同目录分组。

Redmond人物与任务扩写来源为story-data.json、content/people.json及content/narrative-expansion.json；HP43与真实来源存于historical-people.json。C59归black-establishment，与bellandi独立；两者在directoryGroups的local-politics下统一展示为地方政治势力。其他势力中的黑人建制派为独立条目，迁移原两图和相关资料，不再使用politicalNetwork嵌套结构。现为59名游戏人物、43名历史人物、10个顶层其他势力、24张势力图；主线及分支数量保持。

州政府条目的institutions保存州警与县警的完整历史资料记录，供检索、旧链接及场景图归档使用，不再递归展示。FactionDossier统一只呈现一套势力正文；警务简述合入州政府structure，anchorIds保留两机构的旧faction/history锚点。势力图志同样只生成十组主档案；网页使用20张图，24张原始势力图及其画廊元数据继续保留。

CitySymbols仅渲染旗帜图片与名称，无旗帜链接、下载或设计说明。civic-symbols锚点保留以兼容旧链接；城市图志同样不输出旗帜设计说明和下载链接。

content/chapter-art.json保存9组章节图，类型与读取位于types/chapter-art.ts、data/chapter-art.ts。ChapterConcepts复用ConceptImage和全局画廊；第七幕普通区只读共同前奏，BranchGraph内的路线图区随当前任务／选择筛选。逐幕目录使用本组首图；generate-chapter-art.mjs校验资产、章节与任务／路线映射，并生成图集。

## 2026-12-08：C3彩虹联盟

/rainbow-coalition为独立全宽栏目，C3位于C1党派介绍、C2其他势力之后。正文数据在content/rainbow-coalition.json，三张专属概念图元数据在content/rainbow-art.json；页面及交互由RainbowCoalitionView.vue维护。community选择社会基础，ending选择五条互斥终章预览，查询更新保留当前锚点和阅读位置，未知值回到有效默认项。

群体、人物和历史参照读取既有ID，不创建新党籍、职位、任务或路线门槛。generate-rainbow.mjs校验人物、任务、路线、来源与图片，生成docs/Rainbow_Coalition.md及公开下载ALL_POWER_Rainbow_Coalition.md。专图接入共享ConceptLightbox；原始PNG只作本地创作存档，公开使用public/coalition中的WebP。历史和创作取舍见docs/Rainbow_Coalition_Sources.md，完整图片提示词见docs/Rainbow_Art_Prompts.md。

## 2026-12-08：其他势力目录与详情路由

/factions为简洁封面目录，q与kind查询继续搜索完整资料并恢复筛选；/factions/:id使用数据中的顶层稳定ID读取完整FactionDossier。factionPageEntry解析顶层归属，factionPath统一生成详情及附属机构锚点，topFactionById负责顶层路由校验。侧栏C2的势力快捷入口按数据列出十项，详情页自动展开，当前项高亮；未知ID进入404。

旧/factions#faction-id与#history-id链接保留查询并跳到所属详情；state-police、county-police直达归入state页面的警务简述。跨势力联系改为详情直达。FactionDossier的pageHeading将根标题提升为h1，每个详情页只呈现一组势力介绍。目录可下载与十组网页正文一致的Factions_Atlas。

### 彩虹联盟关系图

CoalitionRelationshipMap.vue接收modelValue与update:modelValue，复用coalition.groups的八组名称、颜色、类别及ID，在社会基础区域替换原卡片选择网格。SVG负责宽屏无箭头连线，HTML原生按钮负责选择与键盘操作；aria-pressed、aria-controls和对应连线同步。父页传入已处理未知参数回退的selectedGroup.id，community查询更新继续保留其他参数及页内锚点。

组件使用局部容器查询：内容宽于790px采用放射图，450—790px使用双列协作连线，更窄时纵向排列；文字不会随整张图缩小。中央UPF及图注说明协作边界，不添加正式议会或成员资格。节点及详情复用原数据，不引入图表依赖或修改历史资料、人物职务与任务。

### 势力详情的人物卡与明信片

FactionPeople.vue位于每个FactionDossier根标题之后、内部职责及配图之前，人物仍取entry.characterIds；姓名/职位读story-data，人设读profileById的motivation及tagline。独立scoped样式控制放大肖像与响应式卡片。下载生成器复用同一人设来源与阅读顺序。

FactionDossier以useScrollScenes绑定本页root，.faction-postcard[data-scroll-scene]用于图文，.faction-note用于说明卡。只对图片按钮施加转正、缩放和平移，图注与正文不倾斜。root.motion-enabled控制自动动效，不提供暂停开关；系统减弱动态效果和无API时呈现静态全文。路由切换通过详情root的key重建观察范围，复用既有清理逻辑与ConceptLightbox。

FactionHistory根据sections.length展示，生成器允许任意条数和空列表，有内容时继续校验原型、人物、任务和来源。医学合并主题以空行保留分段，网页用pre-line阅读；大学混合事件拆分，历史主题数由数据决定。


### 独立黑人建制派与地方政治势力

/factions/black-establishment使用普通FactionDossier，与/factions/bellandi并列，双方通过connections表达合作。原两张black-network图片沿用历史路径和ID以兼容画廊，生成器只对这两项迁移路径作精确许可，不把路径当作当代归属。每组仍为两图，总量24张、网页20张；生成器按记录验证唯一性和数量关系，不再锁定九组上限。

人物展示组local-politics包含两个独立factionIds，当前黑人建制派具名人物仅C59。后续可在同一数据结构新增角色，不用把网络当作Clarence个人或Bellandi的下属。旧人物分组和底层分组锚点由CharactersView保留别名，原查询参数映射继续有效。


### F1与F2玩法介绍

/gameplay/resources与/gameplay/community分别为行动资源、社区建设，F栏启用两项并保留原分组导航行为。内容分别由content/resource-gameplay.json与content/community-gameplay.json维护；纯函数describePressure和computeCommunityPlan负责阅读示例，不读写玩家存档。通缉为即时追捕反馈，不生成犯罪记录；低星仅极轻微影响声望，高星推高监视。剧情司法程序不作为常驻资源；建设检查空间、人手、供应、治理与运营支持。generate-gameplay.mjs验证图片和任务链接，生成两份网页同源Markdown下载；既有完整讨论稿继续保留。


ActionResourceLevels.vue在F1旧十类说明区之前呈现监视与人民声望两张主卡，通缉说明单独保留。内容由content/core-action-levels.json维护，样式隔离为cal-前缀。core-action-levels.ts维护通缉、主角与政党共用的一项监视和一个人民声望，不维护群体数值或地区／群体／对象选择；结束追捕只将通缉归零，不建立案件状态。两卡后设置全宽预设区，下载文档同步社区支持、其他势力评价与每级监视风险。

### 2026-12-09：用户最新通缉机制与独立组合控件

本项覆盖旧实现中activeCase、追捕后保留犯罪记录及三项完全独立的解释。通缉采用GTA式0—5星即时响应，结束后不留犯罪记录。1—3星对声望只有极轻微负面影响，4—5星推高政治监视；这里仅展示影响方向，不设固定增减量。

content/core-action-levels.json的每级通缉以effect说明游戏内行为影响，monitoringImpact说明对监视的影响，reputationImpact说明对声望的影响。三个选择器互不覆盖，第二模块的监视与当前地区／群体／评价对象声望可手动组合；结束追捕只将wanted归零，保留两个选定等级。切换档位是阅读，不累计惩罚或自动提交其他等级变化。下方情境仅载入监视与声望，不修改上方通缉；兼容数据中的旧wanted字段不参与该操作或下载情境说明。

resource-gameplay.json的pressurePresets不再包含activeCase，aftermath改为追捕结束无犯罪记录而政治监视延续。cases稳定ID暂留以兼容现有资料生成，展示名改为剧情司法程序：它是任务维度，不进入常驻资源。法庭、M56线人确证、军事干预条件及固定结局沿用现有叙事；原始聊天记录不改写。

### 2026-12-10：1—5级按钮与通缉再次点击归零

本项覆盖旧0级按钮、监视／声望0级数据和选中边框方案。core-action-levels.json仅wanted保留value=0状态供自由行动说明读取；surveillance与reputation的levels只包含1—5，三项图标和下方分级列表都仅渲染1—5按钮。每项interactionHelp提供简洁操作文案。

监视默认1级，声望默认和未建立的地区／群体／评价对象分组均为1级。监视与声望有效值钳制到1—5，点击当前值仍保持；通缉有效状态为0—5，点击当前1—5星切换到0，点击另一星级则切换到该值。通缉归零不改动监视、声望或其他分组。resource-gameplay.json的watchLevels按1—5顺序保存五个标题，pressurePresets.watch继续保存实际等级值，读取标题时须按等级减一映射，不把1级当作数组下标1。

选中样式仅点亮图标，移除选中外框、阴影及底色；focus-visible保留键盘焦点提示。原有两个模块与监视／声望组合、剧情边界及固定结局保持，历史记录不改写。

### 2026-12-10：移除对象维度，主角与政党共用状态

用户最新要求覆盖此前subject、contexts.subjects和地区／群体／对象三维声望记录。core-action-levels.json删除contexts.subjects，不再选择Simone或PLP；监视为二者共用的一项状态，声望仅以地区和群体索引，二者读取相同的对应等级。切换地区或群体保留各自声望，但不再产生个人与政党两条记录。

监视默认1级，声望默认及未建立的地区／群体组合均为1级。interactionHelp与下载文档同步共享状态说明。人物关系里的私人信任、现实利益和未履行承诺继续保留，它们不进入声望键或另一条个人等级。共用状态不改变机构职责、剧情信息边界或固定结局。两个模块、1—5图标、无选中框、通缉复点归零、不自动联动另两项及无犯罪记录保持；旧设计记录只作为历史，本项覆盖其对象维度。

### 2026-12-10：固定四类声望数据与两方监视反应

用户最新要求覆盖旧contexts、地区／群体声望键及所有筛选。core-action-levels.json删除contexts，新增reputationAudiences数组，稳定ID依次为community、alliance-education、government-business、fbi-police，对应用户原文四个标题。每项包含summary及五级levels，各级具有value、title、english、scene、effect、response、limits；四卡同时展示自己的专属详情，不复用通用声望levels充当四方后果。

新增monitoringResponses五行，以value=1—5读取governmentBusiness与fbiPolice两列具体反应。监视仍为一项共享状态，四类声望以各自ID保存，全部默认及最低1级。scenarios.values只包含surveillance和reputations四ID字典，不再包含wanted或单一reputation。场景仅载入五项阅读示例，不改通缉，不计算正式涨跌。

政府商业与执法反应不等于所有机构全面同谋，社区和联盟教育不作为统一监视机构。监视不自动扣声望，执法高声望不自动降监视、不代表结盟或免罪。保留通缉复点归零、无犯罪记录、图标仅点亮与键盘焦点；私人关系和全部固定剧情保持。下载内容同步四类20级说明及五行监视反应，旧记录作为历史保留。

### 2026-12-10：预设分类、剧情节点元数据与绿蓝配色

scenarios增加kind：四个原有情境为reading，七个新增剧情快照为story-stage。阶段项另带missionId与stageLabel，节点为M12、M20、M34、M38、M47、M59、M64；values继续仅包含surveillance和四ID的reputations，不包含wanted。预设手动载入，不联动通缉或执行正式涨跌结算。

M34标为“已确认节点”，验证surveillance=1且四类reputations均为5；这是本次用户确认的固定状态。其余阶段标“阶段方案”，description和lesson说明本轮新增、可调整，不能表述成旧定稿。下载文档同步kind、任务链接、标签和全部五项快照，M34边界保留轰炸物损、救援及机构非结盟／非豁免。

UI使用绿色表示监视、蓝色表示声望，保留中性炭黑卡片和图标点亮而无选中外框。预设组件位于两张主卡之后，独立占满宽度，按阅读示例／剧情阶段分组；四类声望仍同时显示，不恢复任何范围或对象筛选。历史记录保留，本项覆盖最新布局、识别色和M34固定节点。

### 2026-12-10：单值声望与reputationResponses

用户最新纠正覆盖reputationAudiences、四项声望字典与四卡布局。删除reputationAudiences，systems.reputation保留唯一1—5等级；新增reputationResponses五行，每行以value读取community、allianceEducation、governmentBusiness、fbiPolice四类反应。它们均由同一个reputation值索引，不创建独立等级。monitoringResponses结构及内容保持。

11个scenarios的kind、missionId、stageLabel保留，values统一为surveillance与reputation两个数字；M34固定{surveillance:1,reputation:5}，其他阶段先取原community快照值，仍标可调整方案。生成器和下载只输出两个值及同级反应，不保留旧reputations对象或四项各5文案。私人关系不进入声望状态。

监视绿色、声望蓝色，各为一张主卡，下方全宽11预设保留。二者默认最低1级，无0级按钮；声望后果中的四方反应不产生筛选或额外控件。通缉复点归零、不改其他控件、无犯罪记录、图标无选中框及键盘焦点保持，旧记录作为历史由本项覆盖。

### 2026-12-10：COMMUNITY REPUTATION与逐级monitoringImpact

systems.reputation及资源说明改为COMMUNITY REPUTATION，仍只保存一个reputation数值。五级scene、effect和response描述人民信任、志愿参与、议事和互助韧性；每级新增monitoringImpact字符串，1—2解释影响较低但不排除调查，3解释可能开始受关注，4—5解释广泛支持、动员与自治能力可能被视为统治威胁。它是文案风险，不是固定加级函数或自动状态更新。

reputationResponses.community保留社区具体后果，其他三个字段仅表示评价和印象，不再写声望自动带来学校、合同、供应、雇佣、会谈或执法便利；这些依赖具体关系、承诺与剧情。FBI警方对群众基础的重视不表示友好、协助或降低监视。monitoringResponses原样保持。

11预设的values、ID、kind、missionId与stageLabel保持，仅调整不相容的description和lesson；M34仍固定{surveillance:1,reputation:5}，不能被一般高声望风险覆盖。生成器同步五级monitoringImpact与新后果文本，控件独立、默认最低1级、绿蓝两卡、全宽预设、无选中框与通缉复点归零保持。历史记录只追加覆盖说明，不改原始聊天或其他剧情。

### 2026-12-10：changeGuide结构与升降说明

systems.surveillance和systems.reputation新增changeGuide，包含increase、decrease两组条目数组，以及timing、boundary字符串。每个条目为{title,description,source}，source使用玩家行动、政治判断或剧情节点；每方向约3—4条。既有raise／lower同步为概括，监视lower必须写明导致实际下降的条件，而非仅提高组织韧性。

生成器与下载同步完整指南。说明只解释因果，不执行加减分、计时或自动状态联动。声望以持续服务与长期修复为主，不因单纯受压扣分；监视下降需实际约束、投入收缩或明确节点，不能按按钮清国家调查，也不建议破坏服务或掩盖伤害。

本轮11预设完整内容与两张反应表保持，M34仍固定{surveillance:1,reputation:5}。默认最低1级、无0级按钮、独立手选、绿蓝两卡、全宽预设及通缉复点归零／无犯罪记录不变。历史记录只追加说明，不改原始聊天。


## 2026-12-10：下方详情只显示声望与监视的综合后果

用户要求截图所指下方详情区不再改变等级，仅综合两项显示后果。本项覆盖此前逐级按钮与监视／声望详情切换。保留上方两张卡片的独立1—5级选择、默认展开的升降说明及全宽11预设；下方沿用core-level-detail锚点，只读展示当前两项、组合处境和四方反应，不另存或回写等级。

社区内与联盟内和教育业展示同一声望下的支持或评价，政府商业与FBI警方同时展示声望评价和当前监视反应。高声望与高监视可以并存，不能相互抵扣。处境标题按现有“获得支持”和“干扰与施压”描述组织阅读，不构成新结算阈值、胜负判定或自动改级公式。升降指南不在此重复；M34固定监视1／声望5、通缉独立、私人关系及全部固定剧情保持。


## 2026-12-10：一致的选择卡与独立说明章节

ActionResourceLevels的两张社会等级卡通过socialSystems同一模板渲染，使用共同cal-social-card布局，仅图标与识别色不同。独立选择、默认最低1级、图标点亮与无框样式不改。预设仍为两卡的下一节点。

LevelChangeGuide改为普通section与标题／文字列表，不再使用details或summary；它们统一位于core-level-changes，置于预设之后、core-level-detail之前。卡片内不再输出反应dl、升降说明或RouterLink。cal-reputation-pressure仅在core-level-detail中读取当前monitoringImpact；四方反应只在综合后果渲染一次。既有11预设、M34的1／5及25种组合只读展示不变。


## 2026-12-10：八个剧情阶段与固定四列／两列预设

core.scenarios现为8个story-stage与4个reading，总计12项；构建校验两类数量并保留M34固定1／5校验。ActionResourceLevels不再保存selectedPreset、scenarioDescription或额外feedback文本，移除cal-feedback／cal-selected-preset渲染，但保留selectedScenario高亮、独立手选及通缉反馈。

预设网格不再使用auto-fit或420px单列规则，统一显式repeat(4,minmax(0,1fr))，在cal-root容器宽度900px及以下改repeat(2,minmax(0,1fr))。界面剧情阶段按数据中的用户顺序显示。description和lesson仍为资料及按钮提示提供内容，不再在按钮下重复输出。


## 2026-12-10：升降说明置于综合后果之后

ActionResourceLevels的主要节点顺序改为cal-indicator-panels → cal-scenarios → core-level-detail → core-level-changes。core-level-changes整块移动到core-level-detail闭合之后，保留LevelChangeGuide的数据、标题和可见文字。此项覆盖此前的节点顺序；12项预设、独立选择、只读综合后果和M34固定1／5均不变。


## 2026-12-10：行动资源正文统一字号

字号调整限定F1：gameplay.css以gp-resources-page变量和选择器设置正文16px/1.9、辅助12px及标签14px，不扩展到F2或全站。action-resource-levels.css以cal-body-size、cal-body-leading、cal-meta-size和cal-label-size统一显式字号，覆盖原先10—13px的正文声明；旧important声明同步使用对应变量。等级变化正文、生效和边界采用正文色与16px；标题和标签保留层级。只调整排版，不改数据、状态和交互。


## 2026-12-10：合并旧压力观察台并保留收束句

ResourceGameplayView移除describePressure、独立wanted/watch状态及旧#pressure交互节；resource-gameplay.ts仅导出资料。旧wantedLevels/watchLevels/pressurePresets数据和生成器输出／校验移除，压力资源循环仍保留。ActionResourceLevels读取core.wantedNotes并入通缉模块，读取levelCoda两行在等级部分尾部渲染footer#pressure，以兼容旧锚点。下载文档在通缉条目下输出合并说明，不再追加旧观察台副本。单一等级状态、12预设、章节顺序与固定剧情不变。


## 2026-12-10：独立金钱篇章与双资金交互示例

MoneySystem组件位于ActionResourceLevels之后，以resource-gameplay.moneySystem的三步flow、两项accounts、storyFunding和四项rules渲染。原顶层resources.accounts删除；金钱在resources资料中保留稳定ID，但从通用机制选择器和生成文档的“其他资源”列表中过滤，避免重复。头图增加#money入口，旧#money锚点保持。

资金示例的纯函数位于src/data/money-system.ts，只保存personal与organization两项余额；收入只加personal，转入守恒且不能超额，网页筹资示例只对照当前organization余额。1200／0初始、200收入、600目标均为网页演示常量，不是正式剧情数值或存档；不设计提现、消费扣款或正式任务预算锁定方式。生成器校验双资金并同步F1/F2下载；社区预算仍是组织支出的用途记录，不恢复第三钱包。

## 2026-12-10：双余额建设沙盘的状态与反馈

新的建设沙盘覆盖当前MoneySystem内旧的单纯收入／转账演示，使用固定起始预算个人6000、组织0；不提供无限收入按钮。转入只移动两项余额，个人生活示例消费只扣个人，项目投入只扣组织。状态另存每项目累计投入与个人已消费，作为支出记录而非新余额；重置恢复起始预算与零投入。所有操作先验证合法金额、对应余额与项目上限，失败不改状态。

项目配置与阶段图按医疗、厨房、住房分离维护。读取当前阶段、下一阶段与缺口不得改写状态；只有投入成功后才改变累计值和图像阶段。累计投入可先停在两个阶段之间，跨项目切换保留各自进度，达到最高阶段后不再扣钱。起始总额应等于个人余额＋组织余额＋所有项目累计投入＋个人已消费，测试覆盖守恒、拒绝、阶段边界和重置。

阶段图为同一场所的连续画面，加载与替换不能清空已记录的投资；阶段标题、进度和操作状态提供可读的文字反馈，键盘可完成分配和建设，减少动态效果时保留静态正确结果。金额、阈值和消费值均为网页演示配置；它们不进入正式任务状态、声望、监视或终章判定，也不替代社区运行所需的专业人员、供应与授权。主线筹款说明保持，但不再将旧600示例目标当作这个建设沙盘的剧情闸门。

## 2026-12-15：建设预算与资源段落精简

construction-sandbox.json的initialFunds提高至15000，组织初始仍为0；状态守恒与重置继续从配置读取。相关测试以CONSTRUCTION_BUDGET为基准，保留扣款、阶段、拒绝和重置检查。ResourceGameplayView移除#resources及otherResources/resourceId/selectedResource状态，头图删除该段链接，MoneySystem之后直接接#loops。生成器同步移除该资源详述章节，并说明当前预算可完整体验三个建设项目；资源数据与历史文档保留。
