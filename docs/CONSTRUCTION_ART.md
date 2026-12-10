# 建设阶段概念图提示记录

生成模式：内置 `image_gen.imagegen`，未使用 CLI 或外部 API。

每个项目先生成一张精确 3:1 的三联原画（2172×724）。以 Sharp 工程化提取三个 724×724 原生画面，并编码为质量 82 的 WebP；未上采样、未重绘或语义编辑。原始内置工具输出保留于 `C:/Users/panjiangyun/.codex/generated_images/01a25f78-1773-7f31-bee3-d1e0278c9e2d/`，项目 artwork/construction/ 目录另存原画副本。

## 资产与阶段

| 项目 | 阶段0 | 阶段1 | 阶段2 | 原画 |
|---|---|---|---|---|
| 医疗 | public/gameplay/construction/clinic-0.webp 破败房屋 | public/gameplay/construction/clinic-1.webp 社区诊所 | public/gameplay/construction/clinic-2.webp 社区医疗中心 | artwork/construction/clinic-triptych.png |
| 供餐 | public/gameplay/construction/kitchen-0.webp 闲置厨房 | public/gameplay/construction/kitchen-1.webp 早餐供餐点 | public/gameplay/construction/kitchen-2.webp 社区厨房 | artwork/construction/kitchen-triptych.png |
| 住房 | public/gameplay/construction/housing-0.webp 破败住宅 | public/gameplay/construction/housing-1.webp 临时互助住所 | public/gameplay/construction/housing-2.webp 稳定互助住房 | artwork/construction/housing-triptych.png |

所有最终文件的绝对根目录为 `D:/VR-DEV/Sites/AllPower/`。三组图均保持各自建筑身份、摄影角度与光照，并以1960年代的社区服务改善为主题。画面人物均为匿名虚构居民。

## Clinic prompt

Use case: historical-scene.
Asset type: original game website construction-stage concept art, a horizontal TRIPTYCH contact sheet for later engineering extraction into three images.
Create an ultra-wide 3:1 canvas, ideally 3072x1024. Exactly three equally sized square panels, edge-to-edge, LEFT/MIDDLE/RIGHT, no gutters, no panel borders, no labels or text.
Show EXACTLY THE SAME modest two-storey red-brick corner building in all three panels: same street-level three-quarter camera, same framing, same roofline, same front door and five windows, same neighboring houses, same warm late-afternoon daylight. Each panel contains the entire building and a little street/courtyard, not cropped facades.
Setting: fictional New Carthage, Columbia state, USA, late 1960s. Historically plausible working-class Black neighborhood. Painterly realistic open-world game concept art, sophisticated editorial website imagery, subtle film grain, restrained warm browns/brick reds and sage greens, material texture, dignified everyday life.
LEFT panel: abandoned dilapidated small house, boarded windows, peeling paint, broken rain gutter, weeds, debris, shut entrance, not destroyed beyond repair.
MIDDLE panel: same building repaired into a modest free community clinic, intact clean windows and doors, simple awning, waiting bench and potted plants, two or three small anonymous residents and a volunteer, gentle indication of a medical service through setting and modest equipment. No readable signage.
RIGHT panel: same recognizable original building now a community medical center, repaired brickwork, modest low one-storey side wing for treatment and education, shaded accessible entrance, orderly courtyard, a few anonymous neighbors and medical workers, practical mid-century facilities, no luxury redevelopment.
Constraints: preserve building identity, camera, lighting and composition across panels; improvement is community service and stewardship, not wealth display. No modern hospital towers, glass skyscrapers, modern cars, modern medical machines, political symbols, logos, flags, text, watermark, weapons.

## Kitchen prompt

Use case: historical-scene.
Asset type: original game website construction-stage concept art, a horizontal TRIPTYCH contact sheet for later engineering extraction.
Canvas: ultra-wide exactly 3:1, ideally 3072x1024. Exactly THREE equally sized square panels, LEFT/MIDDLE/RIGHT, edge-to-edge; no gutters, no dividers, no borders, no words or labels.
All panels MUST preserve the same building identity, same framing and street-level three-quarter camera, same neighboring buildings and trees, same warm natural afternoon light. Each panel shows the entire modest building and a little sidewalk/courtyard.
Fictional New Carthage, Columbia state, USA, late 1960s, working-class Black neighborhood. Painterly realism for an open-world game editorial website, subtle film grain, warm brick/brown/sage palette, tangible surfaces, dignity and practical community service rather than luxury redevelopment.
No readable signage, logos, political symbols, flags, watermark, weapons, modern cars, modern appliances, plastic futuristic furniture or glass high-rises. Anonymous small background residents only, never fixed named characters.
Subject: the same small single-storey corner brick neighborhood dining hall with a plain low roof, two front windows and one serving-window opening beside a side courtyard.
LEFT: long-shuttered neglected building, dirty windows, peeling wooden door, a broken bench and weeds in courtyard, sparse abandoned food-preparation furniture visible inside.
MIDDLE: same building repaired into a free breakfast serving point, clean door and windows, open serving hatch, a simple table under a fabric awning, a few children and adult volunteers, modest ceramic bowls, no commercial branding.
RIGHT: same original building with a modest practical covered side-courtyard addition, a complete shared community kitchen and pantry, orderly wooden supply shelves/crates, communal tables, small group of neighbors cooking and sharing meals. Preserve roofline and original doorway/window positions; no fancy restaurant redesign.

## Housing prompt

Use case: historical-scene.
Asset type: original game website construction-stage concept art, a horizontal TRIPTYCH contact sheet for later engineering extraction.
Canvas: ultra-wide exactly 3:1, ideally 3072x1024. Exactly THREE equally sized square panels, LEFT/MIDDLE/RIGHT, edge-to-edge; no gutters, no dividers, no borders, no words or labels.
All panels MUST preserve the same building identity, same framing and street-level three-quarter camera, same neighboring buildings and trees, same warm natural afternoon light. Each panel shows the entire modest building and a little sidewalk/courtyard.
Fictional New Carthage, Columbia state, USA, late 1960s, working-class Black neighborhood. Painterly realism for an open-world game editorial website, subtle film grain, warm brick/brown/sage palette, tangible surfaces, dignity and practical community service rather than luxury redevelopment.
No readable signage, logos, political symbols, flags, watermark, weapons, modern cars, modern appliances, plastic futuristic furniture or glass high-rises. Anonymous small background residents only, never fixed named characters.
Subject: the same compact two-storey rowhouse duplex with weathered red-brown brick, a modest raised front stoop, two adjacent front doors, five visible windows and a small shared fenced courtyard.
LEFT: neglected boarded-up duplex, broken shutters, weeds, sagging wire fence and scattered debris, visibly repairable rather than bombed out.
MIDDLE: same duplex restored as temporary mutual-aid accommodation, repaired intact windows and doors, clean steps, simple repaired fence, a few anonymous residents carrying bedding or a bag, basic shared courtyard.
RIGHT: same duplex as stable mutual-aid housing, durable modest repairs and fresh trim, garden beds, repaired shaded stoop and a sheltered shared washing/laundry area in the courtyard, people tending plants and talking. Original building scale and window/door placement remain recognizable; not gentrified or luxury property.
