import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
export async function generateChapterArt(root, archive, rightsNotice) {
  const data = JSON.parse(
    await readFile(path.join(root, "content/chapter-art.json"), "utf8"),
  );
  const chapterIds = [...archive.acts.map((a) => a.id), "E"];
  const groups = new Set(),
    ids = new Set(),
    paths = new Set();
  let count = 0;
  for (const group of data.chapters) {
    if (
      groups.has(group.chapterId) ||
      !chapterIds.includes(group.chapterId) ||
      !group.title ||
      group.artworks.length !== (group.chapterId === "VII" ? 6 : 3)
    )
      throw new Error("Invalid chapter concept group: " + group.chapterId);
    groups.add(group.chapterId);
    const routes = new Set();
    for (const art of group.artworks) {
      if (
        ids.has(art.id) ||
        paths.has(art.src) ||
        !art.title ||
        !art.alt ||
        !art.caption ||
        !art.year ||
        !art.missionIds.length ||
        !art.src.startsWith("chapters/" + group.slug + "/") ||
        !/^chapters\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(art.src)
      )
        throw new Error("Invalid chapter concept metadata: " + art.id);
      for (const id of art.missionIds) {
        const m = archive.missions.find((m) => m.id === id);
        if (!m || m.actId !== group.chapterId)
          throw new Error("Concept outside its chapter: " + art.id + "/" + id);
      }
      if (art.routeId) {
        const route = archive.routes.find((r) => r.id === art.routeId);
        if (
          group.chapterId !== "VII" ||
          !route ||
          routes.has(route.id) ||
          art.missionIds.some((id) => !route.missionIds.includes(id))
        )
          throw new Error("Invalid exclusive route artwork: " + art.id);
        routes.add(route.id);
      }
      const bytes = await readFile(path.join(root, "public", art.src));
      if (
        bytes.length < 1024 ||
        bytes.toString("ascii", 0, 4) !== "RIFF" ||
        bytes.toString("ascii", 8, 12) !== "WEBP"
      )
        throw new Error("Missing chapter artwork: " + art.src);
      ids.add(art.id);
      paths.add(art.src);
      count++;
    }
    if (group.chapterId === "VII" && routes.size !== 5)
      throw new Error("Expected five distinct route illustrations");
  }
  if (groups.size !== chapterIds.length || count !== 30)
    throw new Error("Chapter artwork coverage is incomplete");
  let doc =
    rightsNotice + "# ALL POWER · 逐幕主题概念图集\n\n" + data.note + "\n\n";
  for (const group of data.chapters) {
    const chapter = archive.acts.find((a) => a.id === group.chapterId);
    doc += "## " + (chapter?.label || "尾声") + " · " + group.title + "\n\n";
    for (const art of group.artworks)
      doc +=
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
        "\n\n关联任务：" +
        art.missionIds.join("、") +
        (art.routeId ? "；互斥路线：" + art.routeId : "") +
        "。\n\n";
    const chapterFile = group.slug + ".md",
      chapterPath = path.join(root, "docs/chapters", chapterFile);
    let chapterDoc = await readFile(chapterPath, "utf8");
    chapterDoc +=
      "\n## 本幕主题概念图\n\n" +
      data.note +
      "\n\n" +
      group.artworks
        .map(
          (art) =>
            "- **" +
            art.title +
            "**：" +
            art.year +
            "。" +
            (art.routeId ? art.routeId + "互斥路线；" : "") +
            "资产：public/" +
            art.src +
            "。",
        )
        .join("\n") +
      "\n";
    await writeFile(chapterPath, chapterDoc);
  }
  await writeFile(
    path.join(root, "docs/Chapter_Art_Atlas.md"),
    doc.trimEnd() + "\n",
  );
  return { chapterArtGroups: groups.size, chapterArtworks: count };
}
