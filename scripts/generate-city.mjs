import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function generateCity(root, narrative, rightsNotice) {
  const city = JSON.parse(
    await readFile(path.join(root, "content/city.json"), "utf8"),
  );
  const arts = [city.art, ...city.districts.map((d) => d.art)];
  const artIds = new Set();
  const artPaths = new Set();
  for (const art of arts) {
    if (
      !art ||
      !art.id ||
      !art.alt ||
      !art.caption ||
      !art.title ||
      !art.year ||
      artIds.has(art.id) ||
      artPaths.has(art.src)
    )
      throw new Error("Missing or duplicate city concept art");
    const publicRoot = path.resolve(root, "public");
    const file = path.resolve(publicRoot, art.src);
    if (
      !file.startsWith(publicRoot + path.sep) ||
      !art.src.startsWith("concepts/")
    )
      throw new Error(`Invalid concept asset path: ${art.src}`);
    const bytes = await readFile(file);
    if (
      bytes.length < 1024 ||
      bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a"
    )
      throw new Error(`Invalid concept PNG: ${art.src}`);
    artIds.add(art.id);
    artPaths.add(art.src);
  }
  const flags = city.symbols?.flags;
  if (
    !flags ||
    flags.length !== 2 ||
    new Set(flags.map((f) => f.id)).size !== 2
  )
    throw new Error("Expected two distinct civic flags");
  for (const flag of flags) {
    if (
      !["new-carthage", "columbia"].includes(flag.id) ||
      flag.ratio !== "2:3" ||
      flag.src !== "flags/" + flag.id + ".svg" ||
      flag.png !== "flags/" + flag.id + ".png" ||
      !flag.alt ||
      !flag.meanings.length ||
      !flag.references.length ||
      flag.palette.some((c) => !/^#[0-9A-F]{6}$/i.test(c.hex))
    )
      throw new Error("Invalid civic flag metadata: " + flag.id);
    const svg = await readFile(path.join(root, "public", flag.src), "utf8");
    const png = await readFile(path.join(root, "public", flag.png));
    if (
      !svg.includes('viewBox="0 0 900 600"') ||
      !svg.includes("<title") ||
      png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
      png.readUInt32BE(16) !== 1800 ||
      png.readUInt32BE(20) !== 1200
    )
      throw new Error("Invalid civic flag artwork: " + flag.id);
  }
  const ids = new Set(),
    slugs = new Set(),
    places = new Set();
  const eraIds = city.eras.map((e) => e.id);
  if (new Set(eraIds).size !== eraIds.length)
    throw new Error("Duplicate city era");
  for (const district of city.districts) {
    if (
      !["existing", "planning"].includes(district.naming) ||
      district.label.length !== 2 ||
      !district.label.every(Number.isFinite)
    )
      throw new Error(`Invalid district coordinates: ${district.id}`);
    for (const state of Object.values(district.eras))
      if (
        !["ordinary", "building", "pressure", "damaged", "legacy"].includes(
          state.condition,
        )
      )
        throw new Error(`Invalid district condition: ${district.id}`);

    if (ids.has(district.id) || slugs.has(district.slug))
      throw new Error(`Duplicate district: ${district.id}`);
    ids.add(district.id);
    slugs.add(district.slug);
    if (eraIds.some((id) => !district.eras[id]))
      throw new Error(`Missing district era: ${district.id}`);
    if (
      district.characterIds.some(
        (id) => !narrative.characters.some((c) => c.id === id),
      )
    )
      throw new Error(`Unknown district character: ${district.id}`);
    if (
      district.storylineIds.some(
        (id) => !narrative.storylines.some((l) => l.id === id),
      )
    )
      throw new Error(`Unknown district storyline: ${district.id}`);
    const seen = new Set();
    for (const link of district.missionLinks) {
      if (
        !narrative.missions.some((m) => m.id === link.missionId) ||
        seen.has(link.missionId) ||
        !["explicit", "thematic"].includes(link.kind) ||
        !link.note
      )
        throw new Error(
          `Invalid place evidence: ${district.id}/${link.missionId}`,
        );
      seen.add(link.missionId);
    }
  }
  for (const place of city.landmarks) {
    if (!["community", "institution", "everyday"].includes(place.kind))
      throw new Error(`Invalid landmark kind: ${place.id}`);

    if (
      places.has(place.id) ||
      !ids.has(place.districtId) ||
      !Number.isFinite(place.x) ||
      !Number.isFinite(place.y)
    )
      throw new Error(`Invalid landmark: ${place.id}`);
    places.add(place.id);
    const district = city.districts.find((d) => d.id === place.districtId);
    if (
      place.missionIds.some(
        (id) => !district.missionLinks.some((link) => link.missionId === id),
      )
    )
      throw new Error(`Landmark outside district mission index: ${place.id}`);
  }
  let md = `# ALL POWER · 新迦太基城市与地区图志\n\n${rightsNotice}> ${city.boundary}\n\n## 城市介绍\n\n${city.introduction.join("\n\n")}\n\n`;
  for (const item of city.foundations)
    md += `### ${item.title}\n\n${item.text}\n\n`;
  md +=
    "## " +
    city.symbols.title +
    "\n\n" +
    city.symbols.intro +
    "\n\n" +
    city.symbols.note +
    "\n\n";
  for (const flag of flags) {
    const url = "https://pannic17.github.io/GD-AllPower/";
    md +=
      "### " +
      flag.name +
      " / " +
      flag.english +
      "\n\n" +
      "![" +
      flag.alt +
      "](" +
      url +
      flag.src +
      ")\n\n" +
      flag.description +
      "\n\n比例：" +
      flag.ratio +
      "（高:宽）。\n\n" +
      flag.meanings.map((m) => "- **" + m.title + "**：" + m.text).join("\n") +
      "\n\n" +
      flag.usage +
      "\n\n" +
      "[下载 SVG](" +
      url +
      flag.src +
      ") · [下载高清 PNG](" +
      url +
      flag.png +
      ")\n\n" +
      "设计参考：\n\n" +
      flag.references
        .map((r) => "- [" + r.label + "](" + r.url + ")：" + r.note)
        .join("\n") +
      "\n\n";
  }
  md +=
    "## 城市的年代\n\n" +
    city.eras
      .map((e) => `### ${e.years} · ${e.title}\n\n${e.summary}\n`)
      .join("\n") +
    "\n";
  for (const d of city.districts) {
    md += `## ${d.name} / ${d.english}\n\n${d.naming === "existing" ? "沿用现有地名；地区扩写为草案。" : "功能性地区名称与边界为本次规划草案。"}\n\n${d.summary}\n\n### 景观与日常\n\n${d.atmosphere}\n\n${d.dailyLife}\n\n### 核心矛盾与剧情走向\n\n${d.conflict}\n\n${d.arc}\n\n`;
    md +=
      "| 年代 | 状态 | 地区变化 |\n|---|---|---|\n" +
      city.eras
        .map(
          (e) =>
            `| ${e.years} | ${d.eras[e.id].title} | ${d.eras[e.id].text} |`,
        )
        .join("\n") +
      "\n\n";
    md +=
      "### 地点与任务证据\n\n" +
      d.missionLinks
        .map(
          (l) =>
            `- ${l.missionId}（${l.kind === "explicit" ? "明确地点" : "主题关联"}）：${l.note}`,
        )
        .join("\n") +
      "\n\n";
    md +=
      "### 设施节点\n\n" +
      city.landmarks
        .filter((p) => p.districtId === d.id)
        .map((p) => `- **${p.name}**：${p.summary}`)
        .join("\n") +
      "\n\n";
  }
  md +=
    "## 地图阅读说明\n\n" +
    city.mapGuide.map((g) => `### ${g.title}\n\n${g.text}`).join("\n\n") +
    "\n";
  md +=
    "\n## 原创场景概念图\n\n以下为生成式虚构场景概念，不是历史照片或核心人物正式造型。Blackwood图表现1969年毁坏之前的繁荣。\n\n" +
    arts
      .map(
        (art) =>
          `- **${art.title}**（${art.year}）：${art.caption}。资产：${art.src}。`,
      )
      .join("\n") +
    "\n";
  await mkdir(path.join(root, "docs"), { recursive: true });
  await mkdir(path.join(root, "public"), { recursive: true });
  await writeFile(path.join(root, "docs/City_Atlas.md"), md);
  await writeFile(path.join(root, "public/ALL_POWER_City_Atlas.md"), md);
  return {
    districts: ids.size,
    landmarks: places.size,
    conceptImages: artIds.size,
    civicFlags: flags.length,
  };
}
