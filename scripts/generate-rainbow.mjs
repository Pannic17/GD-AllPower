import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function generateRainbowCoalition(root, archive, rightsNotice) {
  const data = JSON.parse(
    await readFile(path.join(root, "content/rainbow-coalition.json"), "utf8"),
  );
  const artworks = JSON.parse(
    await readFile(path.join(root, "content/rainbow-art.json"), "utf8"),
  );
  const politicalField = JSON.parse(
    await readFile(path.join(root, "content/parties.json"), "utf8"),
  );
  const text = (value, context) => {
    if (typeof value !== "string" || !value.trim())
      throw new Error(`Missing coalition text: ${context}`);
    return value;
  };
  const unique = (items, key, context) => {
    if (
      !Array.isArray(items) ||
      !items.length ||
      new Set(items.map((item) => item[key])).size !== items.length
    )
      throw new Error(`Invalid coalition collection: ${context}`);
    for (const item of items) text(item[key], `${context}.${key}`);
  };
  const validateIds = (ids, pool, context) => {
    if (
      !Array.isArray(ids) ||
      new Set(ids).size !== ids.length ||
      ids.some((id) => !pool.some((item) => item.id === id))
    )
      throw new Error(`Invalid coalition references: ${context}`);
  };
  const sources = new Set(data.sources.map((source) => source.id));
  unique(politicalField.companions, "id", "political field organizations");
  unique(politicalField.sources, "id", "political field sources");
  for (const organization of politicalField.companions) {
    for (const key of ["name", "english", "kind", "text", "extra", "status"])
      text(organization[key], `political field.${organization.id}.${key}`);
    validateIds(
      organization.characterIds,
      archive.characters,
      "political field characters",
    );
    validateIds(
      organization.missionIds,
      archive.missions,
      "political field missions",
    );
    validateIds(
      organization.sourceIds || [],
      politicalField.sources,
      "political field sources",
    );
  }
  for (const source of politicalField.sources) {
    text(source.title, "political field source title");
    if (new URL(source.url).protocol !== "https:")
      throw new Error("Invalid political field source URL");
  }
  const politicalFieldArt = politicalField.artworks.find(
    (art) => art.key === "people-assembly",
  );
  if (
    !politicalFieldArt ||
    !/^organizations\/[a-z-]+\.webp$/.test(politicalFieldArt.src)
  )
    throw new Error("Missing political field illustration");
  for (const key of ["title", "alt", "caption", "year"])
    text(politicalFieldArt[key], `political field art.${key}`);
  const politicalFieldBytes = await readFile(
    path.join(root, "public", politicalFieldArt.src),
  );
  if (
    politicalFieldBytes.toString("ascii", 0, 4) !== "RIFF" ||
    politicalFieldBytes.toString("ascii", 8, 12) !== "WEBP"
  )
    throw new Error("Invalid political field image");
  const validateSources = (ids) => {
    if (
      !Array.isArray(ids) ||
      !ids.length ||
      ids.some((id) => !sources.has(id))
    )
      throw new Error("Invalid coalition source reference");
  };
  for (const [key, value] of Object.entries(data.identity))
    text(value, `identity.${key}`);
  text(data.boundary, "boundary");
  for (const paragraph of data.introduction) text(paragraph, "introduction");
  for (const key of ["groups", "principles", "demands", "timeline", "sources"])
    unique(data[key], "id", key);
  unique(data.people, "characterId", "people");
  unique(data.routes, "routeId", "routes");
  for (const group of data.groups) {
    for (const key of [
      "name",
      "english",
      "kind",
      "contribution",
      "tension",
      "status",
    ])
      text(group[key], `group.${key}`);
    if (!/^#[0-9a-f]{6}$/i.test(group.color))
      throw new Error(`Invalid coalition color: ${group.id}`);
    validateIds(group.characterIds, archive.characters, `group.${group.id}`);
    if (!group.priorities.length)
      throw new Error(`Missing coalition priorities: ${group.id}`);
    for (const priority of group.priorities)
      text(priority, `group.${group.id}.priorities`);
  }
  for (const person of data.people) {
    validateIds([person.characterId], archive.characters, "person");
    if (!["core", "partners", "interlocutors"].includes(person.category))
      throw new Error("Invalid coalition person category");
    text(person.label, "person.label");
    text(person.text, "person.text");
  }
  for (const entry of [...data.principles, ...data.demands]) {
    text(entry.title, "principle/demand.title");
    text(entry.text, "principle/demand.text");
  }
  for (const stage of data.timeline) {
    for (const key of ["years", "title", "text"])
      text(stage[key], `timeline.${key}`);
    validateIds(
      stage.missionIds,
      archive.missions,
      `timeline.${stage.id}.missions`,
    );
    validateIds(
      stage.characterIds,
      archive.characters,
      `timeline.${stage.id}.characters`,
    );
  }
  if (data.routes.length !== archive.routes.length)
    throw new Error("Coalition endings must cover the five exclusive routes");
  for (const ending of data.routes) {
    validateIds([ending.routeId], archive.routes, "ending");
    text(ending.title, "ending.title");
    text(ending.text, "ending.text");
  }
  text(data.timelineIntro, "timelineIntro");
  text(data.history.title, "history.title");
  text(data.history.boundary, "history.boundary");
  for (const paragraph of data.history.paragraphs) {
    text(paragraph.text, "history.paragraph");
    validateSources(paragraph.sourceIds);
  }
  for (const person of data.history.people) {
    for (const key of ["name", "role", "text"])
      text(person[key], `history.person.${key}`);
    if (person.characterId)
      validateIds(
        [person.characterId],
        archive.characters,
        "historical character mapping",
      );
    validateSources(person.sourceIds);
  }
  for (const source of data.sources) {
    for (const key of ["title", "org"]) text(source[key], `source.${key}`);
    if (new URL(source.url).protocol !== "https:")
      throw new Error("Invalid coalition source URL");
  }
  for (const note of data.sourceNotes) text(note, "source note");
  unique(artworks, "id", "artworks");
  unique(artworks, "key", "artwork keys");
  for (const art of artworks) {
    for (const key of ["title", "alt", "caption", "year"])
      text(art[key], `art.${key}`);
    if (!/^coalition\/[a-z-]+\.webp$/.test(art.src))
      throw new Error("Invalid coalition asset path");
    const bytes = await readFile(path.join(root, "public", art.src));
    if (
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    )
      throw new Error(`Invalid coalition image: ${art.src}`);
  }
  for (const key of ["hall", "aid", "delegates"])
    if (!artworks.some((art) => art.key === key))
      throw new Error(`Missing coalition artwork: ${key}`);

  const personName = (id) =>
    archive.characters.find((person) => person.id === id)?.name;
  const missionNames = (ids) =>
    ids
      .map((id) => {
        const mission = archive.missions.find((item) => item.id === id);
        return `${id} · ${mission.title}`;
      })
      .join("、");
  const refs = (ids) =>
    ids
      .map((id) => {
        const source = data.sources.find((item) => item.id === id);
        return `[${source.org}](${source.url})`;
      })
      .join("，");
  let doc =
    rightsNotice +
    `# 彩虹联盟 / Rainbow Coalition\n\n## ${data.identity.formalName} / United People's Front\n\n${data.boundary}\n\n`;
  doc +=
    Object.entries({
      组织性质: data.identity.kind,
      建立: data.identity.founded,
      主要时期: data.identity.period,
      活动地: data.identity.location,
    })
      .map(([key, value]) => `- **${key}：** ${value}`)
      .join("\n") + `\n\n${data.identity.motto}\n\n`;
  for (const paragraph of data.introduction) doc += paragraph + "\n\n";
  doc +=
    "## 社会基础与独立伙伴\n\n这些条目呈现协作位置，不是正式成员名册。\n\n";
  for (const group of data.groups) {
    doc += `### ${group.name}\n\n${group.english}\n\n**参与类型：** ${group.kind}\n\n**身份边界：** ${group.status}\n\n${group.priorities.map((priority) => `- ${priority}`).join("\n")}\n\n**带入联盟的力量：** ${group.contribution}\n\n**仍需面对的分歧：** ${group.tension}\n\n`;
    if (group.characterIds.length)
      doc += `相关人物：${group.characterIds.map(personName).join("、")}\n\n`;
  }
  for (const [heading, entries] of [
    ["共同诉求", data.demands],
    ["合作原则", data.principles],
  ]) {
    doc += `## ${heading}\n\n`;
    for (const entry of entries)
      doc += `### ${entry.title}\n\n${entry.text}\n\n`;
  }
  doc +=
    "## 联盟与广泛政治场域\n\nALLIANCES & THE WIDER POLITICAL FIELD\n\n### 联盟不是吞并，合作也不是隶属。\n\nUPF保留各社区的独立声音。民主党与共和党则作为真实时代背景另列，不据历史原型推定每名虚构角色的党籍。\n\n";
  doc += `${politicalFieldArt.year} · ${politicalFieldArt.caption}\n\n![${politicalFieldArt.alt}](https://pannic17.github.io/GD-AllPower/${politicalFieldArt.src})\n\n`;
  for (const organization of politicalField.companions) {
    doc += `### ${organization.name} / ${organization.english}\n\n**性质：** ${organization.kind}\n\n${organization.text}\n\n${organization.extra}\n\n**设定状态：** ${organization.status}\n\n`;
    if (organization.characterIds.length)
      doc += `相关人物：${organization.characterIds
        .map((id) => {
          const character = archive.characters.find((item) => item.id === id);
          return `${id} · ${character.name}（${character.role}）`;
        })
        .join("、")}\n\n`;
    if (organization.missionIds.length)
      doc += `关联任务：${missionNames(organization.missionIds)}\n\n`;
    for (const id of organization.sourceIds || []) {
      const source = politicalField.sources.find((item) => item.id === id);
      doc += `资料来源：[${source.title}](${source.url})\n\n`;
    }
  }
  doc += "## 人物与联络\n\n";
  const categories = {
    core: "联盟推动与社区代表",
    partners: "独立协作伙伴",
    interlocutors: "协商对象与制度边界",
  };
  for (const [category, label] of Object.entries(categories)) {
    doc += `### ${label}\n\n`;
    for (const person of data.people.filter(
      (item) => item.category === category,
    )) {
      const character = archive.characters.find(
        (item) => item.id === person.characterId,
      );
      doc += `#### ${character.name}\n\n**既有职位／身份：** ${character.role}\n\n**联盟相关作用：** ${person.label}\n\n${person.text}\n\n`;
    }
  }
  doc += `## 联盟历程\n\n${data.timelineIntro}\n\n`;
  for (const stage of data.timeline)
    doc += `### ${stage.years} · ${stage.title}\n\n${stage.text}\n\n相关人物：${stage.characterIds.map(personName).join("、")}\n\n关联任务：${missionNames(stage.missionIds)}\n\n`;
  doc +=
    "## 五条互斥终章\n\nM59每次只进入一条路线，随后全部汇入M60。Robert在M60后的E01离城，Simone在所有路线存活。\n\n";
  for (const ending of data.routes) {
    const route = archive.routes.find((item) => item.id === ending.routeId);
    doc += `### ${ending.routeId} · ${ending.title}\n\n**革命高点：** ${route.peak}\n\n${ending.text}\n\n分支任务：${missionNames(route.missionIds)}\n\n`;
  }
  doc += `## ${data.history.title}\n\n${data.history.boundary}\n\n`;
  for (const paragraph of data.history.paragraphs)
    doc += `${paragraph.text} ${refs(paragraph.sourceIds)}\n\n`;
  for (const person of data.history.people) {
    doc += `### ${person.name}\n\n**历史角色：** ${person.role}\n\n${person.text}\n\n`;
    if (person.characterId)
      doc += `游戏中的历史参照对应：${personName(person.characterId)}（改编人物并非历史本人）。\n\n`;
    doc += refs(person.sourceIds) + "\n\n";
  }
  doc += "## 改编与资料说明\n\n" + data.sourceNotes.join("\n\n") + "\n\n";
  for (const source of data.sources)
    doc += `- [${source.title}](${source.url}) · ${source.org}\n`;
  doc +=
    "\n## 原创概念图\n\n配图为虚构场景，不是历史照片。完整制作提示词见docs/Rainbow_Art_Prompts.md。\n\n";
  for (const art of artworks)
    doc += `### ${art.title}\n\n${art.year} · ${art.caption}\n\n![${art.alt}](https://pannic17.github.io/GD-AllPower/${art.src})\n\n`;
  const output = doc.trimEnd() + "\n";
  await writeFile(path.join(root, "docs/Rainbow_Coalition.md"), output);
  await writeFile(
    path.join(root, "public/ALL_POWER_Rainbow_Coalition.md"),
    output,
  );
  return {
    coalitionGroups: data.groups.length,
    coalitionPeople: data.people.length,
    coalitionStages: data.timeline.length,
    coalitionArtworks: artworks.length,
  };
}
