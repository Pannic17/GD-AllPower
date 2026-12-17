# ALL POWER · Simone Carter 主角视觉设计规范

> © 2026 Pannic17。保留所有权利。原创设定、图像及文字的使用遵循项目 LICENSE。
>
> 文档版本：1.0 · Afro现行形象版 · 2026-12-08。适用于后续概念图、剧情插图、角色肖像、宣传图与三维角色前期设计。

## 1. 使用目的与依据

本规范把当前已采用的Simone形象整理为可复用的视觉基准，帮助不同场景中的她保持同一个人的面貌、发型、眼镜、肤色与气质。文字说明配合参考图使用；仅重复人物姓名或提示词不能保证生成结果一致。

人物身份与剧情以现行V5.0及 `content/simone.json`、`docs/SETTING_DECISIONS.md` 为依据；视觉以本页列出的四张Afro新版图为依据。本文中构图、灯光、材质与交付要求属于制作规范，不补充人物的出生资料、医疗经历、亲密关系或新剧情。

**每次生成前的最小准备：附上新版主肖像，注明场景年份，复制第10节的身份固定段，再添加一个场景段。**

## 2. 唯一主参考与辅助参考

### 2.1 主参考：面貌、发型与眼镜

![Simone现行主参考：圆形Afro、大框圆角眼镜、黑色皮衣与高领衫](https://pannic17.github.io/GD-AllPower/portraits/c05-afro.webp)

| 项目 | 当前基准 |
|---|---|
| 主参考编号 | SC-REF-01 |
| 网页文件 | `public/portraits/c05-afro.webp` |
| 原始文件 | `art/characters/simone-afro/signature.png`（本地制作源，不纳入公开仓库） |
| 网页尺寸 | 1000 × 1250，4:5 |
| 用途 | 绑定同一面孔、头发轮廓、眼镜形状、肤色与基础画风 |

主参考控制“是谁”。辅助图帮助说明同一个人在其他衣着、动作和光线下的表现。发生轻微五官偏移时，回到SC-REF-01核对，不将偏移累积到下一张图。

### 2.2 辅助参考：三种生活状态

| SC-REF-02 · 街头 | SC-REF-03 · 社区工作 | SC-REF-04 · 私人时间 |
|---|---|---|
| ![街头参考](https://pannic17.github.io/GD-AllPower/characters/simone/street-afro.webp) | ![社区工作参考](https://pannic17.github.io/GD-AllPower/characters/simone/community-afro.webp) | ![私人生活参考](https://pannic17.github.io/GD-AllPower/characters/simone/off-duty-afro.webp) |
| 黑色皮衣、黑高领、深色长裤；街区行动 | 米白卷袖衬衫、赭黄围裙；共同劳动 | 铁锈红开衫、深色针织；放松与思考 |

三张网页文件分别为 `public/characters/simone/street-afro.webp`、`community-afro.webp`、`off-duty-afro.webp`，均为1672 × 941，接近16:9。原始PNG分别位于本地 `art/characters/simone-afro/street.png`、`community.png`、`off-duty.png`。

### 2.3 参考优先级

1. 当前用户明确提出的新修改，以及据此修订的本规范。
2. SC-REF-01：当前面貌与标志轮廓。
3. SC-REF-02—04：动作、衣着、光线与生活情境。
4. 仅用于当前画面的环境、服装或摄影参考。

用户最初提供的历史照片是本轮造型灵感来源。日常生成以现行原创肖像绑定身份，不再把历史照片当成Simone的面貌底图。`c05.webp`、`c05-special.webp` 与无 `-afro` 后缀的三张旧生活图属于历史方案，不与新版混合用作身份参考。

目前没有正式正面、纯侧面、背面或全身转面表。后续制作这些视图时，需标明“补充视图草案”，核对后才能提升为新基准；不可声称现有四图已经定义了完整三维结构。

## 3. 角色身份与年龄

| 项目 | 已定内容 | 对绘图的作用 |
|---|---|---|
| 姓名 | Simone Carter | 始终是同一名原创角色 |
| 身份 | 非裔美国跨性别女性 | 以她现行女性形象描绘，保持尊严、行动能力与日常生活感 |
| 年龄起点 | 1963年21岁 | 每次按场景年份注明年龄，不能一直固定为某个年龄段 |
| 社会性别 | 故事开始前已完成社会性别转换 | 不因跨性别身份自动补造身体或医疗特征 |
| 城市 | 哥伦比亚州新迦太基 | 城市与人物均按虚构世界观处理 |
| 党内职务 | 行动事务部长 | 是行动与协调者，图像不将她改成最高主席或替代其他领导人 |
| 命运边界 | 所有正式尾声存活 | 配图需对应具体候选处境，不将所有结局合并 |

| 场景年份 | 按年度估算的年龄 |
|---|---|
| 1963 | 21岁 |
| 1966 | 约24岁 |
| 1968 | 约26岁 |
| 1970 | 约28岁 |
| 1972 | 约30岁 |

党内职务仅适用于组织成立及任职之后；早期街头生活画面不提前加入部长身份、党务徽章或后期事件。

生日未定，表格用于视觉制作的年度估算，不确定具体生日或出生日期。早期画面可更显年轻，后期可体现疲惫与经历，仍须保留相同骨相、五官关系、肤色和发型识别。

身高、体重、精确身体尺寸、固定步态、伤疤、纹身与痣的位置尚未写定。保持参考图中的自然成人比例；不要从一张图的暗部或小色点推导永久身体设定。

## 4. 必须稳定的视觉识别

| 部位 | 保持的特征 | 核对方式 |
|---|---|---|
| 整体轮廓 | 大体积、蓬松圆形的自然Afro与大框眼镜构成主要识别 | 缩小看图，仍应能认出相同头部轮廓 |
| 脸形 | 沿用主参考的略长、柔和带棱角的脸部结构，颧部与下颌有自然转折 | 核对额头、颧部、嘴与下巴的相互位置，避免随场景换脸 |
| 眉眼 | 自然深色眉毛，眼睛与眉骨关系以主参考为准；镜片后可读到眼神 | 表情可变，眼距、眉眼关系不能重塑 |
| 鼻与唇 | 保留主参考的鼻部轮廓、鼻翼宽度与饱满嘴唇 | 转头时保持体积，不把五官统一成模板脸 |
| 肤色 | 自然深棕肤色，保留真实皮肤纹理与明暗层次 | 对照中间调；暖光、冷光与高光均不应改变基础肤色 |
| 头发 | 大而蓬松的自然卷，圆形但边缘不规则，具有细小卷曲与空气感 | 体积以主参考为准，不缩回贴头短卷，不变成光滑硬球 |
| 眼镜 | 深棕色、有厚度的大框圆角方形全框，清晰鼻梁桥与镜腿 | 形状、尺度与框色一致；镜片有轻微暖色但能看见眼睛 |
| 气质 | 警觉、镇定、有主见，能行动也能倾听 | 不把所有场景都画成愤怒、冷酷或宣讲姿态 |

### 发型细节

Afro应具有真实卷发层次：发根较密，边缘卷曲松散，受光处有少量暖色反光。头发本色保持深色，不因轮廓光变成整头染色。移动、室内光与相机角度可以改变局部轮廓，但不能改变基本体积。避免加入新刘海、长直发、辫子或发饰作为默认版本。

### 眼镜细节

镜框是脸部身份的一部分，不能只给她“任意复古眼镜”。避免窄金属框、尖锐猫眼框、细小圆框、现代运动镜或深色不透光镜片。反光不应长时间盖住双眼；侧面要能读出镜腿与耳部的合理连接。若剧情画面确需摘镜，应在场景说明中明确写成临时状态，并继续以原脸形为基准。

### 身体与姿态

保留主参考的自然体态与肩颈关系，不追求广告模特式夸张比例。站立可稳重而放松；工作时身体服务于具体动作；私人时间允许疲惫、发呆或轻微微笑。手指、手腕、袖口和接触物品的位置应有实际承重与接触关系。

## 5. 服装与场景变化规则

衣服可以随劳动、天气、年代和私人生活改变。脸、发型、眼镜与肤色是持续识别的主要依据。

| 场景 | 当前默认穿着 | 材质与状态 |
|---|---|---|
| 主角肖像、街头行动 | 黑色皮衣＋黑色针织高领衫，深色高腰长裤 | 皮革柔韧、有自然磨损与折痕；针织可读出细密纹理 |
| 社区厨房、早餐工作 | 米白棉衬衫卷袖＋赭黄围裙 | 合理褶皱、可清洗工作衣感；动作可信，围裙不成为组织制服 |
| 私人生活、餐馆休息 | 铁锈红开衫＋深色针织衫 | 柔软、实穿，与公共行动中的皮衣形成生活差别 |
| 尚未绘制的其他活动 | 根据具体任务选择符合时期与工作需要的衣着 | 先写成该图的服装方案，不自动宣布为固定衣橱 |

耳饰、首饰、帽子、包、胸章与武器均非当前四图的永久识别条件。需要时依据具体剧情说明加入，不从旧版金耳环、参考照片中的文件或其他人物的配饰推导必备物品。当前四图没有武器，只描述这四个画面，不新增“Simone永久不能持枪”的人物规则。

## 6. 配色、画风与光线

### 配色分工

| 色彩方向 | 用途 | 使用边界 |
|---|---|---|
| 炭黑、黑色 | 皮衣、高领、暗部及网页周边 | 黑色材质仍要有体积与细节 |
| 深棕、暖棕 | 自然肤色、镜框、木质与旧建筑 | 皮肤不按单一十六进制色值平涂 |
| 暗红、铁锈红 | 肖像背景、私人开衫、环境呼应 | 不把全画面统一覆盖为橙红滤镜 |
| 米白、赭黄 | 社区工作衣、围裙与日常物件 | 与主角肤色保留清楚层次 |
| 冷灰或黄昏蓝 | 环境冷光、窗外与空间纵深 | 不改变角色的基础肤色 |

网页界面继续沿用 `#2C2C2C` 与柔和红色；这是界面规范，不要求每张场景图都使用同一背景，也不将人物卡片改成鲜艳阵营色。

### 画面表现

沿用写实电影感的绘画式游戏概念图：自然皮肤、细微笔触、可信的布料与皮革、克制的颗粒和空间层次。角色应像身处具体生活情境中的人。保留原有绘画质感，避免突然切换为真人新闻照片、塑料皮肤的三维渲染、动漫脸或时尚广告精修。

主参考采用柔和正面光与暖色轮廓光。场景可使用日光、阴天、厨房窗光或黄昏混合光；保持双眼和脸部结构可辨。夜景通过环境与受光区域表达，不将整个皮肤压成无细节黑块。旧照片式闪光、黑白或特殊画风属于明确的衍生方案，不取代彩色主参考。

## 7. 构图、裁切与交付

| 用途 | 当前建议 | 需要保留的内容 |
|---|---|---|
| 主角专属肖像 | 4:5，头部至腰部，当前网页1000 × 1250 | 完整Afro、眼镜、肩颈和主要服装；发顶与两侧留余量 |
| 生活与剧情场景 | 16:9附近，当前网页1672 × 941 | 主角可辨、动作自然、环境说明清楚；预留横幅裁切空间 |
| 通用人物卡 | 复用现行肖像，按页面裁切 | 先检查头发和眼睛的位置，不以另一张脸填补 |
| 新视角设定图 | 单独标注正面／侧面／背面／全身草案 | 中性构图、明确参考来源，核对后再列入参考表 |

不把姓名、图注、年代、界面框、标志或水印生成进人物图；网页文字由页面提供。正常场景使用完整背景；只有明确要求角色抠图时才输出透明背景。

网页交付用WebP，原始选定图留PNG。避免为适配尺寸拉伸人物；先按目标比例构图，再做必要的等比例缩放。不要通过裁切弥补生成时被切掉的发顶或缺失的手。

## 8. 每次生成的工作流程

1. **先读依据。** 查看本规范、现行主参考和所涉任务文本，确认场景年份、地点、当时身份与发生的事件。
2. **附上正确图片。** 默认附SC-REF-01作为身份参考；需要时另附一张生活图或环境图，并逐张说明用途。不要同时附新旧人物版本作为同等身份基准。
3. **保留身份段。** 使用第10节固定段。若工具不支持参考图，应标明这一限制，并把结果作为待核对草案，不承诺与现行面貌一致。
4. **只改场景段。** 写清年龄、服装、动作、地点、情绪、光线、镜头与比例，避免加入任务未写定的关系或事件。
5. **先检查识别。** 先看同一张脸、Afro、眼镜、肤色和年龄，再看构图、氛围与细节。
6. **逐项修正。** 例如只修镜框或发型体积时，明确要求其余脸部、肤色、服装与构图不变。优先继续引用主参考，避免连续以偏移图为唯一底图。
7. **完成后入库。** 保存原图、网页图、完整提示词、所用参考编号与日期，更新对应元数据和图注，再核对网页裁切。

每条工具调用都应重新传入所需参考。不要假定另一个对话、工具或模型自动记得前图。固定seed、相同提示词或工具的“人物一致”开关只能作为辅助，不能代替参考图与人工核对。

## 9. 一致性验收表

### 身份与轮廓：任何一项明显失败，先修正再采用

- [ ] 仍是SC-REF-01中的同一个人，脸形、五官关系和肤色没有明显改变。
- [ ] 大圆形自然Afro的体积与卷曲质感正确，发顶和两侧没有意外缺失。
- [ ] 深棕大框圆角眼镜形状与尺度一致，镜片能看见眼睛。
- [ ] 面貌年龄符合场景年份，早期与晚期没有无理由大幅变老或变幼。
- [ ] 参考图、历史人物与其他角色的身份没有被混入Simone。

### 场景与交付：逐图检查

- [ ] 服装符合所选生活状态、时期与任务需要，没有把厨房工作也强制画成皮衣肖像。
- [ ] 表情和姿态对应具体行为，人物拥有自然的日常状态。
- [ ] 眼镜结构、手指、手腕、衣袖与物品接触关系合理。
- [ ] 光线与环境改变后，脸部结构及基础肤色仍可辨认。
- [ ] 没有图内乱码、无意水印、现代物件或未经任务确定的新情节。
- [ ] 原始图完整；网页缩略图、横幅与放大图均可正常阅读。
- [ ] 提示词、参考图编号、文件路径、版本与图注已经记录。

常见返修方向：若镜框变细，只修眼镜；若Afro缩小，只修发型体积；若侧面换脸，重新以SC-REF-01约束骨相；若肤色被强光漂白，修正曝光与中间调；若画面好看但人物已经不相似，优先恢复身份识别。

## 10. 可复用英文提示词

下面的模板用于后续绘图。先附当前主参考图片，再保留A段、填写B段，按需加入C段。方括号是每次需要填写的场景信息，正式发送前应替换完成。

### A. 身份与风格固定段

```text
Create an original illustration of Simone Carter from ALL POWER, the same fictional Black American transgender woman shown in the attached current character reference SC-REF-01. Use that image as the primary identity reference. Preserve her recognizable facial structure, cheekbones, jaw, eye spacing, nose and full lips, natural deep-brown skin, large rounded natural Afro with fine textured curls, and oversized dark-brown rounded-square full-rim 1960s eyeglasses. The lenses are clear with a subtle warm tint; her eyes remain visible. Keep the same person across changes of clothing, pose, camera angle and lighting.

Render in the established realistic cinematic painterly game-concept style: subtle brush texture, natural skin, believable fabric and leather, dimensional lighting and restrained color. This is an original fictional character illustration. Keep the character's face and base skin tone consistent with SC-REF-01. Leave enough room around the Afro for the requested composition.
```

### B. 场景变量段

```text
Scene year: [YEAR]. Simone is approximately [AGE] years old in this scene.
Location and situation: [PERIOD-APPROPRIATE PLACE AND TASK CONTEXT].
Clothing: [OUTFIT AND MATERIALS].
Action and expression: [ONE CLEAR PHYSICAL ACTION AND EMOTIONAL STATE].
Composition: [CAMERA ANGLE, BODY FRAMING AND ASPECT RATIO].
Lighting and environment: [LIGHTING AND ESSENTIAL BACKGROUND DETAILS].
Additional attached references: [IMAGE IDENTIFIER AND ITS ROLE, OR NONE]. Additional images guide clothing or environment only; SC-REF-01 remains the primary identity reference.
```

### C. 一致性与画面约束段

```text
Do not replace her face with the historical style-reference person or another character. Do not revert to the archived short-curl and denim-jacket design. Keep the defining Afro volume and the large brown frames; do not replace the eyeglasses with sunglasses or modern narrow frames. Preserve natural adult anatomy and plausible hand-object contact. Do not add unrequested scars, tattoos, partners, medical history, badges or plot events. No lettering, interface graphics, watermark or modern objects. Keep any scene-specific props limited to the supplied task context.
```

### D. 三个可以直接搭配A、C段使用的场景段

**1968年街头，约26岁：**

```text
Scene year: 1968. Simone is approximately 26. She is walking along a New Carthage neighborhood sidewalk, wearing a black period leather jacket over a black rib-knit turtleneck and dark high-waisted trousers. She naturally carries a folded newspaper and glances toward someone outside the frame with an alert, composed expression. Three-quarter body at eye level, wide 16:9 composition. Afternoon light, brick row houses, a few distant residents and parked 1960s cars. Keep her whole Afro inside the frame. No additional identity reference.
```

**1968年社区厨房，约26岁：**

```text
Scene year: 1968. Simone is approximately 26. In a modest community breakfast kitchen, she wears a cream cotton shirt with rolled sleeves and a plain ochre apron. She holds a serving spoon above a pot while listening to an anonymous adult volunteer. Her face, large Afro and brown glasses remain the same as SC-REF-01. Waist-up three-quarter framing, wide 16:9. Soft window light, worn tile, enamel bowls and practical kitchen utensils. SC-REF-03 may be supplied as a secondary clothing and working-pose reference.
```

**1968年私人休息，约26岁：**

```text
Scene year: 1968. Simone is approximately 26. She sits beside the window of an ordinary neighborhood diner at dusk, wearing a rust-red cardigan over a dark knit top. Keep her recognizable face, large natural Afro and oversized brown glasses. She looks outside with a relaxed, thoughtful expression; her hands rest naturally beside a coffee cup and a closed notebook. Three-quarter waist-up framing, wide 16:9. Warm interior light and cool dusk beyond the glass. SC-REF-04 may be supplied as a secondary clothing and lighting reference.
```

示例只演示视觉状态，不将该街头、厨房或餐馆场景另列为新任务；其他年份应同时修改年龄与任务语境。

## 11. 中文简版交接说明

> 使用附上的SC-REF-01作为Simone Carter的唯一面部主参考。保留同一脸形和五官关系、自然深棕肤色、大体积圆形自然Afro、深棕大框圆角眼镜以及透明微暖镜片。沿用写实、带细微笔触的电影感游戏概念图风格。按指定年份调整年龄，只改变本次需要的服装、动作、场景、光线和镜头；所有变化仍应让她看起来是同一个人。完整保留发型，双眼清晰可读，不加入未定的身体细节、人物关系或剧情。生成后先核对脸、发型、眼镜、肤色与年龄，再检查画面细节。

将这段说明交给他人或其他工具时，同时提供本文件和主参考图片；文字中的参考编号不能代替实际图片附件。

## 12. 资产命名与版本维护

当前四图统一使用 `-afro` 文件名，并通过 `content/simone.json` 与 `content/people.json` 的C05肖像字段接入网页。通用人物卡复用同一专属肖像。

后续变体可按“场景＋年份＋修订标记”命名，并保留用途记录。具体合法路径以当前构建脚本校验为准；现行场景路径只接受英文字母与短横线，不要直接将含数字的建议文件名接入元数据。新文件应保留历史版本，避免无记录覆盖主参考。

只有明确采用了新的设计，才更新本文参考表及规范版本，并同步 `content/simone.json`、C05通用肖像、图注、当前提示词记录及下载文档。不同姿态或光线下的一张好图，不会自动成为新的面貌主参考。

| 本次新增资产记录项 | 填写内容 |
|---|---|
| 用途与场景年份 | 肖像／任务插图／生活图，具体年份与任务 |
| 使用参考 | SC-REF-01及必要的辅助编号 |
| 生成方法与日期 | 所用工具、模型信息（可得时）、日期 |
| 完整提示词 | 身份段、场景段、约束段与后续修改 |
| 保存文件 | 原始图路径与网页图路径 |
| 本次允许变化 | 服装、动作、光线等明确项目 |
| 检查结果 | 第9节逐项核对；未解决问题保留说明 |

## 13. 相关资料

- 主角完整背景、成长与人物关系：`docs/Protagonist_Atlas.md`。
- 主角现行元数据：`content/simone.json`；通用肖像：`content/people.json` 中C05。
- 本轮四图的原始完整提示词与旧版记录：`docs/assets/Simone_Character_Art_Prompts.md`。
- 全站视觉规范：`docs/DESIGN.md`；用户确认的设定：`docs/SETTING_DECISIONS.md`。
- 在线主角介绍：https://pannic17.github.io/GD-AllPower/#/protagonist 。

本规范不宣称文字或单张参考能完全消除生成漂移。以后制作图片时，应持续使用同一主参考、保留清晰的变更范围，并在采用前核对角色识别。
