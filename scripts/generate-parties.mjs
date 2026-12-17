import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { generatePartyLab } from "./generate-party-lab.mjs";
import { generatePartyHistory } from "./generate-party-history.mjs";
export async function generateParties(root, archive, rightsNotice) {
  const historyGuide = await generatePartyHistory(root, archive, rightsNotice);
  const interactionLab = await generatePartyLab(root, archive);
  const party = JSON.parse(
    await readFile(path.join(root, "content/parties.json"), "utf8"),
  );
  const missionIds = new Set(archive.missions.map((m) => m.id)),
    characterIds = new Set(archive.characters.map((c) => c.id)),
    sourceIds = new Set(party.sources.map((source) => source.id));
  function validate(value, key = "") {
    if (Array.isArray(value)) {
      if (key === "missionIds" && value.some((id) => !missionIds.has(id)))
        throw new Error("Invalid party mission: " + value);
      if (key === "characterIds" && value.some((id) => !characterIds.has(id)))
        throw new Error("Invalid party character: " + value);
      if (key === "sourceIds" && value.some((id) => !sourceIds.has(id)))
        throw new Error("Invalid party source reference: " + value);
      for (const v of value) validate(v);
    } else if (value && typeof value === "object")
      for (const [k, v] of Object.entries(value)) {
        if (k === "characterId" && v && !characterIds.has(v))
          throw new Error("Invalid office character: " + v);
        validate(v, k);
      }
  }
  validate(party);
  const requireText = (value, label) => {
    if (typeof value !== "string" || !value.trim())
      throw new Error("Missing party text: " + label);
  };
  if (
    !Array.isArray(party.platform.points) ||
    party.platform.points.length !== 10 ||
    new Set(party.platform.points.map((point) => point.id)).size !== 10
  )
    throw new Error("Expected ten distinct party platform points");
  for (const key of ["eyebrow", "title", "subtitle", "imprint", "closing"])
    requireText(
      party.platform.publication?.[key],
      "platform.publication." + key,
    );
  const currentIds = ["C01", "C02", "C03", "C04", "C10"];
  if (
    !Array.isArray(party.currents) ||
    party.currents.length !== currentIds.length ||
    currentIds.some(
      (id) =>
        party.currents.filter((current) => current.characterId === id)
          .length !== 1,
    )
  )
    throw new Error("Expected the five established party currents");
  for (const current of party.currents) {
    const presentation = current.presentation;
    for (const key of ["kicker", "headline", "tension"])
      requireText(
        presentation?.[key],
        current.characterId + ".presentation." + key,
      );
    if (
      !Array.isArray(presentation?.theses) ||
      presentation.theses.length !== 3
    )
      throw new Error("Expected three theses for " + current.characterId);
    for (const [index, thesis] of presentation.theses.entries())
      for (const key of ["title", "text"])
        requireText(
          thesis?.[key],
          current.characterId + ".theses." + index + "." + key,
        );
  }
  const timelineSource = JSON.parse(
    await readFile(path.join(root, "content/party-timeline.json"), "utf8"),
  );
  const chapterSource = JSON.parse(
    await readFile(path.join(root, "content/chapter-art.json"), "utf8"),
  );
  const timelineArt = chapterSource.chapters.flatMap(
    (chapter) => chapter.artworks,
  );
  if (
    timelineSource.length !== 6 ||
    timelineSource.length !== party.phases.length ||
    timelineSource.length !== archive.leadership.length ||
    new Set(timelineSource.map((entry) => entry.phaseId)).size !==
      party.phases.length ||
    new Set(timelineSource.map((entry) => entry.leadershipMissions)).size !==
      archive.leadership.length ||
    new Set(timelineSource.map((entry) => entry.artId)).size !==
      timelineSource.length
  )
    throw new Error("Incomplete or duplicate party timeline mapping");
  const timeline = timelineSource.map((entry) => {
    const phase = party.phases.find((item) => item.id === entry.phaseId);
    const leadership = archive.leadership.find(
      (item) => item.missions === entry.leadershipMissions,
    );
    const art = timelineArt.find((item) => item.id === entry.artId);
    requireText(entry.tag, "timeline." + entry.phaseId + ".tag");
    if (!phase || !leadership || !art)
      throw new Error("Invalid party timeline entry: " + entry.phaseId);
    const handoff = entry.handoff;
    for (const key of ["from", "to", "title", "cause", "change"])
      requireText(
        handoff?.[key],
        "timeline." + entry.phaseId + ".handoff." + key,
      );
    if (
      !Array.isArray(handoff?.missionIds) ||
      !handoff.missionIds.length ||
      new Set(handoff.missionIds).size !== handoff.missionIds.length ||
      handoff.missionIds.some((id) => !missionIds.has(id))
    )
      throw new Error("Invalid party handoff missions: " + entry.phaseId);
    if (
      phase.leaderIds.some(
        (id) =>
          archive.characters.find((person) => person.id === id)?.name !==
          leadership.leader,
      )
    )
      throw new Error("Party timeline leader mismatch: " + entry.phaseId);
    return { phase, leadership, art, handoff };
  });
  const eraEventSource = JSON.parse(
    await readFile(path.join(root, "content/party-era-events.json"), "utf8"),
  );
  if (!Array.isArray(eraEventSource) || !eraEventSource.length)
    throw new Error("Missing party era events");
  const eraEventIds = new Set();
  const timelineEvents = [];
  for (const event of eraEventSource) {
    if (
      typeof event.id !== "string" ||
      !/^[a-z][a-z-]+$/.test(event.id) ||
      eraEventIds.has(event.id) ||
      party.phases.some((phase) => phase.id === event.id)
    )
      throw new Error("Invalid or duplicate party era event ID: " + event.id);
    eraEventIds.add(event.id);
    if (!timeline.some((entry) => entry.phase.id === event.afterPhaseId))
      throw new Error("Invalid party era event phase: " + event.id);
    if (
      !missionIds.has(event.missionId) ||
      !Array.isArray(event.missionIds) ||
      !event.missionIds.length ||
      new Set(event.missionIds).size !== event.missionIds.length ||
      !event.missionIds.includes(event.missionId) ||
      event.missionIds.some((id) => !missionIds.has(id))
    )
      throw new Error("Invalid party era event mission: " + event.id);
    const art = timelineArt.find((item) => item.id === event.artId);
    if (!art || !/^chapters\/[a-z0-9-]+\/[a-z-]+\.webp$/.test(art.src))
      throw new Error("Invalid party era event art: " + event.id);
    const bytes = await readFile(path.join(root, "public", art.src));
    if (
      bytes.toString("ascii", 0, 4) !== "RIFF" ||
      bytes.toString("ascii", 8, 12) !== "WEBP"
    )
      throw new Error("Invalid party era event image: " + art.src);
    for (const key of ["years", "tag", "title", "subtitle"])
      requireText(event[key], "eraEvent." + event.id + "." + key);
    if (!Array.isArray(event.paragraphs) || !event.paragraphs.length)
      throw new Error("Incomplete party era event text: " + event.id);
    for (const paragraph of event.paragraphs)
      requireText(paragraph, "eraEvent." + event.id + ".paragraphs");
    if (!Array.isArray(event.impacts) || !event.impacts.length)
      throw new Error("Incomplete party era event impacts: " + event.id);
    for (const impact of event.impacts)
      for (const key of ["title", "text"])
        requireText(impact?.[key], "eraEvent." + event.id + ".impact." + key);
    timelineEvents.push({ event, art });
  }
  if (
    !Array.isArray(party.ownershipCharacterIds) ||
    !party.ownershipCharacterIds.length ||
    new Set(party.ownershipCharacterIds).size !==
      party.ownershipCharacterIds.length
  )
    throw new Error("Invalid party ownership selection");
  const partyOwnership = party.ownershipCharacterIds.map((id) => {
    const character = archive.characters.find((person) => person.id === id);
    const record = archive.ownership.find((row) => row[0] === character?.name);
    if (!character?.role || !record?.[1] || !record?.[2])
      throw new Error("Incomplete party ownership record: " + id);
    return { character, missions: record[1], climax: record[2] };
  });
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
  const publication = party.platform.publication;
  doc +=
    publication.eyebrow +
    "\n\n### " +
    publication.title +
    "\n\n" +
    publication.subtitle +
    "\n\n" +
    publication.imprint +
    "\n\n";
  for (const p of party.platform.points)
    doc += `### ${p.title}\n\n${p.text}\n\n关联任务：${missionNames(p.missionIds)}\n\n`;
  doc += publication.closing + "\n\n";
  doc += "## 组织与职务\n\n沿用V5.0职务，不代表所有人物同时任职。\n\n";
  for (const o of party.offices)
    doc += `### ${person(o.characterId).name}\n\n**游戏职务：** ${person(o.characterId).role}\n\n${o.responsibility}\n\n**权力边界：** ${o.boundary}\n\n`;
  doc += "## 成员与议事制度\n\n" + party.governance.note + "\n\n";
  for (const r of party.governance.rules)
    doc += `### ${r.title}\n\n${r.text}\n\n`;
  doc += "## 生存计划\n\n";
  for (const p of party.programs)
    doc += `### ${p.title}\n\n${p.text}\n\n主要人物：${p.characterIds.map((id) => person(id).name).join("、")}\n\n关联任务：${missionNames(p.missionIds)}\n\n`;
  doc +=
    "## 五种党内路线\n\n以下主张为依据既有游戏设定整理的路线概括与编辑性扩写，不是历史人物原话，也不代表五种路线同时成为全党正式纲领。\n\n";
  for (const c of party.currents) {
    const presentation = c.presentation;
    doc += `### ${person(c.characterId).name} · ${c.title}\n\n${c.text}\n\n${presentation.kicker}\n\n**${presentation.headline}**\n\n`;
    for (const thesis of presentation.theses)
      doc += `#### ${thesis.title}\n\n${thesis.text}\n\n`;
    doc += `**路线张力：** ${presentation.tension}\n\n关联任务：${missionNames(c.missionIds)}\n\n`;
  }
  doc +=
    interactionLab.markdown +
    "\n\n" +
    "## 组织历程与领导权时间轴\n\n保留六个领导与组织阶段，重大事件在所属阶段之后独立展开，不新增领导任期；跨任期的相关事件另列跨度，场景图为游戏原创概念图。\n\n";
  for (const { phase, leadership, art, handoff } of timeline) {
    doc += `### ${leadership.years} · ${phase.title}\n\n**${phase.leaderIds.length ? "阶段领导" : "组织状态"}：** ${leadership.leader}\n\n**${phase.leaderIds.length ? "领导阶段" : "尾声范围"}：** ${leadership.missions}\n\n`;
    if (phase.years !== leadership.years)
      doc += `**事件跨度：** ${phase.years}\n\n`;
    doc += `#### 权力变化：${handoff.title}\n\n**从：** ${handoff.from}\n\n**到：** ${handoff.to}\n\n**触发原因：** ${handoff.cause}\n\n**权力怎样变化：** ${handoff.change}\n\n交接相关任务：${missionNames(handoff.missionIds)}\n\n`;
    doc += `${phase.text}\n\n**任期记录：** ${leadership.note}\n\n场景图：${art.title}（${art.src}）\n\n关联任务：${missionNames(phase.missionIds)}\n\n`;
    for (const { event, art: eventArt } of timelineEvents.filter(
      (entry) => entry.event.afterPhaseId === phase.id,
    )) {
      doc += `### ${event.years} · ${event.title}（${event.tag}）\n\n**事件性质：** 领导任期内的独立转折，不新增领导任期。\n\n**事件任务：** ${missionNames([event.missionId])}\n\n**${event.subtitle}**\n\n${event.paragraphs.join("\n\n")}\n\n`;
      for (const impact of event.impacts)
        doc += `#### ${impact.title}\n\n${impact.text}\n\n`;
      doc += `场景图：${eventArt.title}（${eventArt.src}）\n\n关联任务：${missionNames(event.missionIds)}\n\n`;
    }
  }
  doc +=
    "## 党派核心人物的任务归属\n\n仅列党内核心成员与明确党务盟友；独立盟友不因此获得党内职务。\n\n| 人物 | 职位／身份 | 任务范围 | 人物高潮 |\n|---|---|---|---|\n";
  for (const { character, missions, climax } of partyOwnership)
    doc += `| ${character.name} | ${character.role} | ${missions} | ${climax} |\n`;
  doc += "\n";
  doc +=
    "## 联盟与其他党派阅读入口\n\n完整介绍已移至[彩虹联盟页面的联盟与党派章节](https://pannic17.github.io/GD-AllPower/#/rainbow-coalition#companions)，包括联合人民阵线、民主党与共和党的正文、人物、任务与资料来源。下载版见[彩虹联盟设定文档](https://pannic17.github.io/GD-AllPower/ALL_POWER_Rainbow_Coalition.md)。\n\n";
  doc +=
    `## ${party.history.title}\n\n${party.history.text}\n\n${historyGuide.markdown}\n\n### 真实历史与游戏改编对照\n\n| 比较项 | 真实历史与资料语境 | 游戏改编 |\n|---|---|---|\n` +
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
    partyInteractiveMilestones: interactionLab.milestoneCount,
    partyInteractiveRoutes: interactionLab.routeCount,
    partyHistoryTopics: historyGuide.topicCount,
    partyHistorySources: historyGuide.sourceCount,
    partyConceptImages: keys.size,
    organizationEntries: party.companions.length + 1,
  };
}
