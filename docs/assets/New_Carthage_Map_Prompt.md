# 新迦太基模拟地图生成说明

本图使用内置图像生成工具制作，用于ALL POWER虚构城市的空间说明。所有地理方位、道路、街区边界和设施落点为本次规划草案。它是综合城市概念底图，年代切换由网页叙事标注提供，不代表各年的建筑已经逐一重建。

发布资产：`public/maps/new-carthage-atlas.png`。由生成结果原样复制，未用其他工具重绘或修改。

## 最终生成提示词

```text
Use case: stylized-concept
Asset type: high-resolution illustrated city atlas base map for the ALL POWER fictional narrative website, landscape approximately 4:3.
Primary request: Create a convincing, richly detailed simulated city map of New Carthage, a fictional 1960s American industrial port city. This must look like an actual urban map with hundreds of individual building footprints, connected named-type street networks (but no text), blocks, service alleys, railway tracks and rail yards, piers, warehouses, parks, civic buildings and university grounds. Bird's-eye orthographic top-down cartographic illustration, not an isometric skyline and not a simple district diagram.
Style: finely drawn vintage municipal planning atlas, warm ivory paper, charcoal linework, muted terracotta and olive building fills, sage parks and slate blue harbor water. Crisp legible detail with subtle printing texture, professional editorial cartography. Dense, believable continuous urban fabric with different block sizes.
Composition must follow this exact relative neighborhood layout, because website hotspots will be overlaid:
- The land fills the left 82% of the image, water the right 18%; north is up. East coast is roughly vertical, slight natural curve, city occupies almost whole image with only a small clean border.
- University campus in northwest, center at 18% across and 15% down: courtyard buildings, academic quadrangles, tree canopy and a clear school entrance.
- Financial and property center in north-center, center 44% across and 15% down: dense downtown footprints and larger office buildings.
- Civic center in northeast of land, center 68% across and 18% down: monumental city hall, courthouse, plaza and a small public park.
- West End in middle-west, center 17% across and 45% down: row houses, small shops, repair garages, neighborhood streets.
- Blackwood in the middle, center 43% across and 46% down: thriving Black neighborhood commercial main street, mixed residential blocks, a community school and cooperative workshops. This is a composite planning atlas of the city, NOT a specific destruction stage; show intact urban fabric.
- Velvet District in southwest, center 17% across and 79% down: tightly grained nightlife and apartment blocks, corner cafes and a small courtyard housing block.
- Little Italy in south-center, center 43% across and 81% down: compact historical residential blocks, merchant streets and small public squares.
- Harbor and Industry in southeast/east-middle, center 69% across and 62% down: large warehouse footprints, factory yards, rail spurs, cargo sheds and several long piers projecting into the blue water to the east; period cargo ships.
Network: two clear arterial avenues connect north-south civic/downtown to the south and west neighborhoods; cross streets connect West End, Blackwood and harbor. A curved railway runs along the industrial waterfront into the southern rail yard. All streets connect plausibly; do not divide districts into detached floating islands.
Constraints: No modern glass megatowers, no container-port cranes from the 21st century, no satellite photographic texture, no combat, no explosions. No text, letters, numbers, legends, district labels, compass, title or watermarks in the image: all labels and clickable overlays are added in the website for accuracy. Fill the entire canvas with the actual map. No decorative oversized empty border. Detailed visually explanatory map, not a blank schematic.
```
