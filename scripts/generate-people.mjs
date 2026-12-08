import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function generatePeople(root, archive, rightsNotice) {
  const people = JSON.parse(
    await readFile(path.join(root, "content/people.json"), "utf8"),
  );
  const history = JSON.parse(
    await readFile(path.join(root, "content/historical-people.json"), "utf8"),
  );
  const ids = new Set(),
    slugs = new Set(),
    paths = new Set(),
    factions = new Set(people.factions.map((f) => f.id));
  const groupedFactions = new Set();
  const groupIds = new Set();
  for (const group of people.directoryGroups) {
    if (groupIds.has(group.id) || !group.title || !group.factionIds.length)
      throw new Error("Invalid people directory group: " + group.id);
    groupIds.add(group.id);
    for (const id of group.factionIds) {
      if (!factions.has(id) || groupedFactions.has(id))
        throw new Error("Missing or duplicate directory affiliation: " + id);
      groupedFactions.add(id);
    }
  }
  if (groupedFactions.size !== factions.size)
    throw new Error("People directory groups must cover every affiliation");
  const realIds = new Set();
  for (const p of history.people) {
    if (realIds.has(p.id) || !p.summary || !p.boundary || !p.sources.length)
      throw new Error(`Invalid historical person: ${p.id}`);
    for (const s of p.sources)
      if (!s.url.startsWith("https://") || !s.title)
        throw new Error(`Invalid source: ${p.id}`);
    realIds.add(p.id);
  }
  for (const p of people.characters) {
    if (
      ids.has(p.id) ||
      slugs.has(p.slug) ||
      !archive.characters.some((c) => c.id === p.id) ||
      !factions.has(p.factionId) ||
      p.background.length < 2 ||
      !p.motivation ||
      !p.conflict ||
      !p.portrait.alt
    )
      throw new Error(`Invalid character profile: ${p.id}`);
    if (!/^[a-z0-9-]+$/.test(p.slug))
      throw new Error(`Invalid character slug: ${p.slug}`);
    for (const id of p.historicalIds)
      if (!realIds.has(id)) throw new Error(`Missing historical person: ${id}`);
    const publicRoot = path.resolve(root, "public"),
      file = path.resolve(publicRoot, p.portrait.src);
    if (
      !p.portrait.src.startsWith("portraits/") ||
      !file.startsWith(publicRoot + path.sep) ||
      paths.has(file)
    )
      throw new Error(`Invalid portrait path: ${p.id}`);
    const bytes = await readFile(file);
    if (
      bytes.length < 1024 ||
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    )
      throw new Error(`Invalid portrait WebP: ${p.id}`);
    if (
      p.relationshipOrder &&
      (new Set(p.relationshipOrder).size !== p.relationshipOrder.length ||
        p.relationshipOrder.some(
          (id) =>
            !archive.relationships.some(
              (r) => r.id === id && (r.from === p.id || r.to === p.id),
            ),
        ))
    )
      throw new Error("Invalid relationship reading order: " + p.id);
    ids.add(p.id);
    slugs.add(p.slug);
    paths.add(file);
  }
  if (ids.size !== archive.characters.length)
    throw new Error("Character dossiers do not cover all characters");
  for (const [id, refs] of Object.entries(history.eventPeople)) {
    if (
      !archive.histories.some((h) => h.id === id) ||
      refs.some((id) => !realIds.has(id))
    )
      throw new Error(`Invalid event-person mapping: ${id}`);
  }
  let doc =
    rightsNotice +
    "# ALL POWER · 人物与历史参照档案\n\n" +
    people.note +
    "\n\n";
  const simone = JSON.parse(
    await readFile(path.join(root, "content/simone.json"), "utf8"),
  );
  if (simone.characterId !== "C05" || simone.artworks.length !== 4)
    throw new Error("Invalid protagonist gallery");
  const artIds = new Set();
  for (const art of simone.artworks) {
    if (
      artIds.has(art.id) ||
      !art.alt ||
      !art.caption ||
      !/^(characters\/simone\/[a-z-]+|portraits\/c05-[a-z-]+)\.webp$/.test(
        art.src,
      )
    )
      throw new Error("Invalid Simone art");
    const bytes = await readFile(path.join(root, "public", art.src));
    if (
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    )
      throw new Error("Invalid Simone WebP");
    artIds.add(art.id);
  }
  const characterDoc = (p) => {
    const c = archive.characters.find((c) => c.id === p.id);
    return `### ${c.name} / ${c.id}\n\n**游戏职务：** ${c.role}\n\n**人物主题：** ${p.tagline}\n\n${p.background.join("\n\n")}\n\n**动机：** ${p.motivation}\n\n**矛盾：** ${p.conflict}\n\n**关联任务：** ${c.missionIds.join("、") || "尚无固定任务归属"}\n\n**历史人物参照：** ${p.historicalIds.map((id) => history.people.find((h) => h.id === id).name).join("、") || c.prototype}\n\n`;
  };
  doc +=
    "## 主角 · Simone Carter\n\n" +
    characterDoc(people.characters.find((p) => p.id === "C05"));
  doc += "### 专属肖像与生活场景\n\n" + simone.note + "\n\n";
  for (const art of simone.artworks)
    doc += `- **${art.title}**：${art.year} / ${art.caption}。${art.text || ""} 网页资产：public/${art.src}\n`;
  doc += "\n";
  for (const f of people.directoryGroups) {
    doc += `## ${f.title}\n\n${f.description}\n\n`;
    for (const p of people.characters.filter(
      (p) => p.id !== "C05" && f.factionIds.includes(p.factionId),
    ))
      doc += characterDoc(p);
  }
  doc +=
    "## 既有人物关系\n\n| 人物 | 关系 | 人物 | 说明 |\n|---|---|---|---|\n" +
    archive.relationships
      .map(
        (r) =>
          `| ${archive.characters.find((c) => c.id === r.from).name} | ${r.label} | ${archive.characters.find((c) => c.id === r.to).name} | ${r.note} |`,
      )
      .join("\n") +
    "\n\n## 真实历史人物资料\n\n";
  for (const p of history.people)
    doc += `### ${p.nameZh} / ${p.name}\n\n${p.summary}\n\n**改编边界：** ${p.boundary}\n\n${p.sources.map((s) => `- [${s.title}](${s.url})`).join("\n")}\n\n`;
  doc = doc.trimEnd() + "\n";
  await mkdir(path.join(root, "docs"), { recursive: true });
  await writeFile(path.join(root, "docs/People_Atlas.md"), doc);
  await writeFile(path.join(root, "public/ALL_POWER_People_Atlas.md"), doc);
  return {
    portraits: ids.size,
    protagonistArtworks: artIds.size,
    featuredCharacters: people.characters.filter((c) => c.featured).length,
    historicalPeople: realIds.size,
  };
}
