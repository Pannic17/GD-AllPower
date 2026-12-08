import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
export async function generateFactions(root, archive, rightsNotice) {
  const data = JSON.parse(
    await readFile(path.join(root, "content/factions.json"), "utf8"),
  );
  const entries = data.entries.flatMap((entry) => [
    entry,
    ...(entry.institutions || []),
  ]);
  const historicalPeople = JSON.parse(
    await readFile(path.join(root, "content/historical-people.json"), "utf8"),
  ).people;
  const profiles = JSON.parse(
    await readFile(path.join(root, "content/people.json"), "utf8"),
  ).characters;
  const ids = new Set(),
    categories = new Set(data.categories.map((c) => c.id)),
    artIds = new Set(),
    artPaths = new Set();
  const people = (id) => archive.characters.find((c) => c.id === id),
    missions = (id) => archive.missions.find((m) => m.id === id);
  const missionList = (values) =>
    values.map((id) => `${id} ${missions(id).title}`).join("、");
  function validate(value, key = "") {
    if (Array.isArray(value)) {
      if (key === "characterIds" && value.some((id) => !people(id)))
        throw new Error("Unknown faction character");
      if (key === "missionIds" && value.some((id) => !missions(id)))
        throw new Error("Unknown faction mission");
      if (
        key === "routeIds" &&
        value.some((id) => !archive.routes.some((r) => r.id === id))
      )
        throw new Error("Unknown faction route");
      for (const v of value) validate(v);
    } else if (value && typeof value === "object")
      for (const [k, v] of Object.entries(value)) validate(v, k);
  }
  validate(data);
  for (const e of entries) {
    if (
      ids.has(e.id) ||
      !categories.has(e.category) ||
      !e.color?.name ||
      !/^#[0-9A-F]{6}$/.test(e.color?.hex || "") ||
      e.overview.length < 2 ||
      e.structure.length < 3 ||
      e.phases.length < 3 ||
      !e.boundary ||
      !e.characterIds.length ||
      !e.scene?.title ||
      !e.scene?.text
    )
      throw new Error("Incomplete faction entry: " + e.id);
    if (!e.history || !Array.isArray(e.history.sections))
      throw new Error("Missing faction historical context: " + e.id);
    const historySources = e.history.sources || [];
    if (
      !Array.isArray(historySources) ||
      (e.history.sections.length > 0 &&
        (!e.history.intro?.trim() || !historySources.length))
    )
      throw new Error(
        "Missing faction history introduction or sources: " + e.id,
      );
    const historicalSourceIds = new Set(historySources.map((s) => s.id));
    if (
      historicalSourceIds.size !== historySources.length ||
      historySources.some((s) => !s.title || !s.url.startsWith("https://"))
    )
      throw new Error("Invalid faction history sources: " + e.id);
    for (const topic of e.history.sections) {
      if (
        !topic.title ||
        !topic.years ||
        !topic.realWorld?.trim() ||
        !topic.adaptation?.trim() ||
        !topic.sourceIds.length ||
        topic.sourceIds.some((id) => !historicalSourceIds.has(id)) ||
        topic.historicalPersonIds.some(
          (id) => !historicalPeople.some((p) => p.id === id),
        )
      )
        throw new Error(
          "Invalid historical comparison: " + e.id + "/" + topic.title,
        );
    }
    ids.add(e.id);
    if (
      e.artworks.length !== 2 ||
      e.artworks.map((a) => a.key).join(",") !== "exterior,interior"
    )
      throw new Error("Expected two distinct faction artworks: " + e.id);
    for (const art of e.artworks) {
      if (
        artIds.has(art.id) ||
        artPaths.has(art.src) ||
        art.src !== `factions/${e.id}/${art.key}.webp` ||
        !art.title ||
        !art.alt ||
        !art.caption ||
        !art.year
      )
        throw new Error("Invalid faction artwork: " + art.id);
      const bytes = await readFile(path.join(root, "public", art.src));
      if (
        bytes.length < 1024 ||
        bytes.toString("ascii", 0, 4) !== "RIFF" ||
        bytes.toString("ascii", 8, 12) !== "WEBP"
      )
        throw new Error("Invalid faction WebP: " + art.src);
      artIds.add(art.id);
      artPaths.add(art.src);
    }
  }
  for (const entry of entries)
    for (const art of entry.politicalNetwork?.artworks || []) {
      const allowed = ["exterior", "interior"].map(
        (key) => "factions/" + entry.id + "/black-network-" + key + ".webp",
      );
      if (
        artIds.has(art.id) ||
        artPaths.has(art.src) ||
        !allowed.includes(art.src) ||
        !art.alt
      )
        throw new Error("Invalid political network artwork");
      const bytes = await readFile(path.join(root, "public", art.src));
      if (
        bytes.toString("ascii", 0, 4) !== "RIFF" ||
        bytes.toString("ascii", 8, 12) !== "WEBP"
      )
        throw new Error("Invalid political network image");
      artIds.add(art.id);
      artPaths.add(art.src);
    }
  if (data.entries.length !== 9 || ids.size !== 11 || artIds.size !== 24)
    throw new Error(
      "Expected nine powers, two state policing institutions and twenty-four artworks",
    );
  for (const e of entries)
    for (const c of e.connections)
      if (!ids.has(c.targetId)) throw new Error("Invalid faction connection");
  let doc =
    rightsNotice +
    "# ALL POWER · 其他势力图志\n\n" +
    data.note +
    "\n\n" +
    data.visualNote +
    "\n\n## 目录\n\n" +
    data.entries.map((e) => `- ${e.name}`).join("\n") +
    "\n\n";
  for (const e of data.entries) {
    doc += `## ${e.name} / ${e.english}\n\n**${e.tagline}**\n\n代表色：${e.color.name}（${e.color.hex}，网页导览标识）\n\n### 相关人物\n\n`;
    for (const id of e.characterIds) {
      const character = people(id);
      const profile = profiles.find((person) => person.id === id);
      const premise =
        profile?.motivation?.trim() || profile?.tagline?.trim() || "";
      const tagline = profile?.tagline?.trim() || "";
      doc += `#### ${character.name} / ${id}\n\n职位：${character.role}\n\n`;
      if (premise) doc += `人设：${premise}\n\n`;
      if (tagline && tagline !== premise) doc += `人物主题：${tagline}\n\n`;
    }
    doc += "### 内部职责\n\n";
    for (const part of e.structure)
      doc += `#### ${part.title}\n\n${part.text}\n\n相关人物：${part.characterIds.map((id) => people(id).name).join("、")}\n\n`;
    doc += `### 势力概览\n\n${e.summary}\n\n${e.overview.join("\n\n")}\n\n`;
    if (e.politicalNetwork)
      doc +=
        "### " +
        e.politicalNetwork.title +
        "\n\n" +
        e.politicalNetwork.intro +
        "\n\n" +
        e.politicalNetwork.paragraphs.join("\n\n") +
        "\n\n" +
        e.politicalNetwork.artworks
          .map((a) => "- " + a.title + "：public/" + a.src)
          .join("\n") +
        "\n\n";
    doc += `### ${e.scene.title}\n\n${e.scene.text}\n\n`;
    for (const [title, key] of [
      ["目标与诉求", "goals"],
      ["掌握的资源", "resources"],
      ["权力与设定边界", "limits"],
    ])
      doc += `### ${title}\n\n${e[key].map((t) => "- " + t).join("\n")}\n\n`;
    doc += "### 剧情中的变化\n\n";
    for (const phase of e.phases)
      doc += `#### ${phase.title}（${phase.years}）\n\n${phase.text}\n\n对应任务：${missionList(phase.missionIds)}\n\n`;
    doc +=
      "### 与其他势力的联系\n\n" +
      e.connections
        .map(
          (c) =>
            `- **${entries.find((e) => e.id === c.targetId).name} · ${c.label}**：${c.text}`,
        )
        .join("\n") +
      "\n\n";
    if (e.routeIds.length)
      doc +=
        "### 互斥终章关联\n\n" +
        e.routeIds
          .map((id) => {
            const r = archive.routes.find((r) => r.id === id);
            return `- ${r.id} ${r.title}：${r.peak}`;
          })
          .join("\n") +
        "\n\n";
    if (e.history.sections.length)
      doc += "### 历史背景与游戏设定的联系\n\n" + e.history.intro + "\n\n";
    for (const topic of e.history.sections) {
      doc +=
        "#### " +
        topic.title +
        "\n\n" +
        topic.years +
        "\n\n**真实历史：** " +
        topic.realWorld +
        "\n\n**游戏中的联系：** " +
        topic.adaptation +
        "\n\n";
      doc +=
        "相关游戏人物：" +
        topic.characterIds.map((id) => people(id).name).join("、") +
        "\n\n对应任务：" +
        missionList(topic.missionIds) +
        "\n\n";
      if (topic.historicalPersonIds.length)
        doc +=
          "历史人物：" +
          topic.historicalPersonIds
            .map((id) => historicalPeople.find((p) => p.id === id).nameZh)
            .join("、") +
          "\n\n";
      doc +=
        e.history.sources
          .filter((s) => topic.sourceIds.includes(s.id))
          .map((s) => "- [" + s.title + "](" + s.url + ")")
          .join("\n") + "\n\n";
    }
    doc +=
      `### 历史与虚构\n\n${e.boundary}\n\n主要任务索引：${missionList(e.missionIds)}\n\n### 专属场景图\n\n` +
      e.artworks
        .map(
          (a) =>
            `- **${a.title}**：${a.year} / ${a.caption}。网页资产：public/${a.src}`,
        )
        .join("\n") +
      "\n\n";
  }
  doc = doc.trimEnd() + "\n";
  await writeFile(path.join(root, "docs/Factions_Atlas.md"), doc);
  await writeFile(path.join(root, "public/ALL_POWER_Factions_Atlas.md"), doc);
  await writeFile(
    path.join(root, "src/generated/faction-art.json"),
    JSON.stringify(
      entries.flatMap((e) => [
        ...e.artworks,
        ...(e.politicalNetwork?.artworks || []),
      ]),
      null,
      2,
    ) + "\n",
  );
  return {
    factionIntroductions: data.entries.length,
    subordinateInstitutions: entries.length - data.entries.length,
    factionArtworks: artIds.size,
  };
}
