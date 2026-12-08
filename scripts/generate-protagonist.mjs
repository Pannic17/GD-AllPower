import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function generateProtagonist(root, archive, rightsNotice) {
  const simone = JSON.parse(
    await readFile(path.join(root, "content/simone.json"), "utf8"),
  );
  const d = simone.dossier;
  if (
    simone.characterId !== "C05" ||
    !d?.note ||
    d.facts.length !== 6 ||
    d.background.length < 6 ||
    d.arc.length !== 7 ||
    !d.openQuestions.length
  )
    throw new Error("Incomplete protagonist dossier");
  const ids = new Set();
  for (const block of d.background) {
    if (
      ids.has(block.id) ||
      !block.title ||
      block.paragraphs.length < 2 ||
      block.paragraphs.some((p) => !p.trim())
    )
      throw new Error("Invalid protagonist background section");
    ids.add(block.id);
  }
  for (const stage of d.arc) {
    if (!stage.title || !stage.years || !stage.text || !stage.missionIds.length)
      throw new Error("Incomplete protagonist arc");
    for (const id of stage.missionIds) {
      const mission = archive.missions.find((m) => m.id === id);
      if (
        !mission ||
        mission.type === "branch" ||
        !mission.characterIds.includes("C05")
      )
        throw new Error("Invalid protagonist mission: " + id);
    }
  }
  const people = JSON.parse(
    await readFile(path.join(root, "content/people.json"), "utf8"),
  );
  const profile = people.characters.find((p) => p.id === "C05");
  let doc =
    rightsNotice +
    "# ALL POWER · 主角介绍 / Simone Carter\n\n" +
    simone.introduction +
    "\n\n" +
    d.note +
    "\n\n";
  doc +=
    "## 身份与固定设定\n\n| 项目 | 设定 | 边界 |\n|---|---|---|\n" +
    d.facts
      .map((f) => "| " + f.label + " | " + f.value + " | " + f.note + " |")
      .join("\n") +
    "\n\n";
  doc += "## 人物背景提要\n\n" + profile.background.join("\n\n") + "\n\n";
  doc += "## 专属肖像与生活场景\n\n" + simone.note + "\n\n";
  for (const art of simone.artworks)
    doc +=
      "### " +
      art.title +
      "\n\n![" +
      art.alt +
      "](https://pannic17.github.io/GD-AllPower/" +
      art.src +
      ")\n\n" +
      art.caption +
      "\n\n" +
      (art.text || "") +
      "\n\n";
  for (const block of d.background)
    doc +=
      "## " + block.title + "\n\n" + block.paragraphs.join("\n\n") + "\n\n";
  doc += "## 性格、长处与矛盾\n\n";
  for (const item of d.traits)
    doc +=
      "### " +
      item.title +
      "\n\n" +
      item.strength +
      "\n\n" +
      item.tension +
      "\n\n";
  doc += "## 行动职责与边界\n\n";
  for (const item of d.responsibilities)
    doc += "### " + item.title + "\n\n" + item.text + "\n\n";
  doc += "## 人物成长轨迹\n\n";
  for (const stage of d.arc)
    doc +=
      "### " + stage.years + " / " + stage.title + "\n\n" + stage.text + "\n\n";
  doc += "## 外观、表达与私人生活\n\n";
  for (const item of d.everyday)
    doc += "### " + item.title + "\n\n" + item.text + "\n\n";
  doc +=
    "## 尚未确定\n\n" +
    d.openQuestions.map((p) => "- " + p).join("\n") +
    "\n\n";
  const { connections } = JSON.parse(
    await readFile(path.join(root, "content/simone-connections.json"), "utf8"),
  );
  const connectionIds = new Set();
  doc +=
    "## 人物关系\n\n私人纽带与革命同行。公职、政商网络与警务接触的关联留在完整资料库，不列入本主角专用文档。\n\n";
  for (const entry of connections) {
    const other = archive.characters.find((c) => c.id === entry.characterId);
    if (
      !other ||
      connectionIds.has(entry.characterId) ||
      !entry.label ||
      !entry.headline ||
      !entry.text ||
      !entry.sources?.length
    )
      throw new Error("Invalid protagonist connection: " + entry.characterId);
    connectionIds.add(entry.characterId);
    doc +=
      "### " +
      other.name +
      " / " +
      entry.label +
      "\n\n" +
      entry.headline +
      "\n\n" +
      entry.text +
      "\n\n";
  }
  await writeFile(
    path.join(root, "docs/Protagonist_Atlas.md"),
    doc.trimEnd() + "\n",
  );
  await writeFile(
    path.join(root, "public/ALL_POWER_Protagonist_Atlas.md"),
    doc.trimEnd() + "\n",
  );
  return {
    protagonistBiographySections: d.background.length,
    protagonistArcStages: d.arc.length,
  };
}
