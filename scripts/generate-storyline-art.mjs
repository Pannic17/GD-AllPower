import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function generateStorylineArt(root, archive, rightsNotice) {
  const data = JSON.parse(
    await readFile(path.join(root, "content/storyline-art.json"), "utf8"),
  );
  const groups = new Set(),
    ids = new Set(),
    paths = new Set();
  const missions = new Map(archive.missions.map((m) => [m.id, m]));
  let count = 0;
  let doc =
    rightsNotice +
    "# ALL POWER · 不同故事线主题概念图集\n\n" +
    data.note +
    "\n\n";
  for (const group of data.lines) {
    const line = archive.storylines.find((l) => l.id === group.storylineId);
    if (
      !line ||
      line.slug !== group.slug ||
      groups.has(line.id) ||
      !group.title ||
      group.artworks.length !== 3
    )
      throw new Error("Invalid storyline artwork group: " + group.storylineId);
    groups.add(line.id);
    const stages = new Set();
    let section = "## 本故事线主题概念图\n\n" + data.note + "\n\n";
    doc += "## " + line.title + " · " + group.title + "\n\n";
    for (const art of group.artworks) {
      const stage = line.stages.find((s) => s.id === art.stageId);
      if (
        !stage ||
        ids.has(art.id) ||
        paths.has(art.src) ||
        ![art.title, art.alt, art.caption, art.year, art.summary].every(
          (s) => typeof s === "string" && s.trim(),
        ) ||
        !Array.isArray(art.missionIds) ||
        !art.missionIds.length ||
        new Set(art.missionIds).size !== art.missionIds.length ||
        !art.src.startsWith("storylines/" + line.slug + "/") ||
        !/^storylines\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(art.src)
      )
        throw new Error("Invalid storyline artwork metadata: " + art.id);
      for (const id of art.missionIds) {
        if (!missions.has(id) || !stage.missionIds.includes(id))
          throw new Error(
            "Artwork outside its storyline stage: " + art.id + "/" + id,
          );
      }
      const bytes = await readFile(path.join(root, "public", art.src));
      if (
        bytes.length < 1024 ||
        bytes.toString("ascii", 0, 4) !== "RIFF" ||
        bytes.toString("ascii", 8, 12) !== "WEBP"
      )
        throw new Error("Missing storyline artwork: " + art.src);
      ids.add(art.id);
      paths.add(art.src);
      stages.add(stage.id);
      count++;
      const block =
        "### " +
        art.title +
        "\n\n![" +
        art.alt +
        "](https://pannic17.github.io/GD-AllPower/" +
        art.src +
        ")\n\n" +
        art.year +
        " / " +
        art.caption +
        "\n\n" +
        art.summary +
        "\n\n" +
        "阅读阶段：" +
        stage.title +
        "；关联任务：" +
        art.missionIds.join("、") +
        "。\n\n";
      doc += block;
      section += block;
    }
    if (stages.size < 2)
      throw new Error(
        "Storyline artwork lacks distinct narrative phases: " + line.id,
      );
    const file = path.join(root, "docs/storylines", line.slug + ".md");
    const text = await readFile(file, "utf8");
    const at = text.indexOf("\n## 最终去向");
    if (at < 0)
      throw new Error("Storyline document insertion point missing: " + line.id);
    await writeFile(
      file,
      (text.slice(0, at) + "\n" + section + text.slice(at)).trimEnd() + "\n",
    );
  }
  if (groups.size !== archive.storylines.length || count !== 21)
    throw new Error("Incomplete storyline artwork coverage");
  await writeFile(
    path.join(root, "docs/Storyline_Art_Atlas.md"),
    doc.trimEnd() + "\n",
  );
  return { storylineArtGroups: groups.size, storylineArtworks: count };
}
