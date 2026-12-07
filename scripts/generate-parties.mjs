import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
export async function generateParties(root, archive, rightsNotice) {
  const party = JSON.parse(
    await readFile(path.join(root, "content/parties.json"), "utf8"),
  );
  const missionIds = new Set(archive.missions.map((m) => m.id)),
    characterIds = new Set(archive.characters.map((c) => c.id));
  function validate(value, key = "") {
    if (Array.isArray(value)) {
      if (key === "missionIds" && value.some((id) => !missionIds.has(id)))
        throw new Error("Invalid party mission: " + value);
      if (key === "characterIds" && value.some((id) => !characterIds.has(id)))
        throw new Error("Invalid party character: " + value);
      for (const v of value) validate(v);
    } else if (value && typeof value === "object")
      for (const [k, v] of Object.entries(value)) {
        if (k === "characterId" && v && !characterIds.has(v))
          throw new Error("Invalid office character: " + v);
        validate(v, k);
      }
  }
  validate(party);
  const keys = new Set();
  for (const art of party.artworks) {
    if (keys.has(art.id) || !/^organizations\/[a-z-]+\.webp$/.test(art.src))
      throw new Error("Invalid party art: " + art.id);
    keys.add(art.id);
    const bytes = await readFile(path.join(root, "public", art.src));
    if (
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    )
      throw new Error("Invalid party image: " + art.src);
  }
  if (keys.size !== 4) throw new Error("Expected four party images");
  for (const s of party.sources)
    if (!s.url.startsWith("https://")) throw new Error("Invalid party source");
  const missionNames = (ids) =>
    ids
      .map((id) => {
        const m = archive.missions.find((m) => m.id === id);
        return `${id} ${m.title}`;
      })
      .join("、");
  const person = (id) => archive.characters.find((c) => c.id === id);
  let doc =
    rightsNotice +
    "# ALL POWER · 党派与组织设定\n\n" +
    party.boundary +
    "\n\n## 黑豹解放党\n\n";
  for (const [k, v] of Object.entries(party.identity))
    doc += `- **${{ name: "中文名称", shortName: "简称", english: "英文名称", acronym: "缩写", kind: "组织性质", founded: "成立", location: "主要活动地", period: "统一组织时期", motto: "口号", namingNote: "命名说明" }[k] || k}：** ${v}\n`;
  doc +=
    "\n" +
    party.introduction.join("\n\n") +
    "\n\n## 政治主张与十项议题\n\n" +
    party.platform.note +
    "\n\n";
  for (const p of party.platform.points)
    doc += `### ${p.title}\n\n${p.text}\n\n关联任务：${missionNames(p.missionIds)}\n\n`;
  doc += "## 组织与职务\n\n沿用V5.0职务，不代表所有人物同时任职。\n\n";
  for (const o of party.offices)
    doc += `### ${person(o.characterId).name}\n\n**游戏职务：** ${person(o.characterId).role}\n\n${o.responsibility}\n\n**权力边界：** ${o.boundary}\n\n`;
  doc += "## 成员与议事制度\n\n" + party.governance.note + "\n\n";
  for (const r of party.governance.rules)
    doc += `### ${r.title}\n\n${r.text}\n\n`;
  doc += "## 生存计划\n\n";
  for (const p of party.programs)
    doc += `### ${p.title}\n\n${p.text}\n\n主要人物：${p.characterIds.map((id) => person(id).name).join("、")}\n\n关联任务：${missionNames(p.missionIds)}\n\n`;
  doc += "## 四种党内路线\n\n";
  for (const c of party.currents)
    doc += `### ${person(c.characterId).name} · ${c.title}\n\n${c.text}\n\n关联任务：${missionNames(c.missionIds)}\n\n`;
  doc += "## 组织历程\n\n";
  for (const p of party.phases)
    doc += `### ${p.title}（${p.years}）\n\n${p.text}\n\n${p.missionIds ? `关联任务：${missionNames(p.missionIds)}\n\n` : ""}`;
  doc += "## 联盟与其他党派\n\n";
  for (const c of party.companions)
    doc += `### ${c.name} / ${c.english}\n\n**性质：** ${c.kind}\n\n${c.text}\n\n${c.extra}\n\n**设定状态：** ${c.status}\n\n${c.missionIds.length ? `关联任务：${missionNames(c.missionIds)}\n\n` : ""}`;
  doc +=
    `## ${party.history.title}\n\n${party.history.text}\n\n| 比较项 | 真实历史与资料语境 | 游戏改编 |\n|---|---|---|\n` +
    party.history.differences
      .map((r) => "| " + r.join(" | ") + " |")
      .join("\n") +
    "\n\n## 原创组织场景图\n\n";
  for (const a of party.artworks)
    doc += `### ${a.title}\n\n${a.year} · ${a.caption}\n\n网页资产：public/${a.src}\n\n`;
  doc +=
    "## 历史资料来源\n\n" +
    party.sources.map((s) => `- [${s.title}](${s.url})`).join("\n") +
    "\n";
  await writeFile(path.join(root, "docs/Party_Atlas.md"), doc.trimEnd() + "\n");
  await writeFile(
    path.join(root, "public/ALL_POWER_Party_Atlas.md"),
    doc.trimEnd() + "\n",
  );
  return {
    partyConceptImages: keys.size,
    organizationEntries: party.companions.length + 1,
  };
}
