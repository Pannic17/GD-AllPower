import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function generatePartyHistory(root, archive, rightsNotice) {
  const data = JSON.parse(
    await readFile(
      path.join(root, "content/black-panther-history.json"),
      "utf8",
    ),
  );
  const sources = new Map(
    data.sources.map((source, index) => [
      source.id,
      { ...source, number: index + 1 },
    ]),
  );
  const missions = new Set(archive.missions.map((mission) => mission.id));
  const requiredText = (text, label) => {
    if (typeof text !== "string" || !text.trim())
      throw new Error("Missing history text: " + label);
  };
  for (const key of [
    "title",
    "introduction",
    "boundary",
    "readingNote",
    "gameBoundary",
    "reviewedOn",
  ])
    requiredText(data[key], key);
  if (
    !Array.isArray(data.topics) ||
    data.topics.length < 10 ||
    new Set(data.topics.map((topic) => topic.id)).size !== data.topics.length
  )
    throw new Error("Incomplete party history topics");
  if (sources.size !== data.sources.length)
    throw new Error("Duplicate history source");
  for (const source of data.sources) {
    requiredText(source.title, source.id + ".title");
    requiredText(source.publisher, source.id + ".publisher");
    if (new URL(source.url).protocol !== "https:")
      throw new Error("Invalid history source URL: " + source.id);
  }
  const validateSources = (ids, label) => {
    if (
      !Array.isArray(ids) ||
      !ids.length ||
      ids.some((id) => !sources.has(id))
    )
      throw new Error("Invalid history citations: " + label);
  };
  validateSources(data.gameBoundarySourceIds, "gameBoundary");
  for (const topic of data.topics) {
    if (!/^[a-z][a-z-]+$/.test(topic.id))
      throw new Error("Invalid history topic ID: " + topic.id);
    for (const key of ["title", "shortTitle", "period"])
      requiredText(topic[key], topic.id + "." + key);
    if (!Array.isArray(topic.paragraphs) || topic.paragraphs.length < 2)
      throw new Error("Incomplete history topic: " + topic.id);
    for (const paragraph of topic.paragraphs) {
      requiredText(paragraph.text, topic.id);
      validateSources(paragraph.sourceIds, topic.id);
    }
    requiredText(topic.adaptation?.text, topic.id + ".adaptation");
    if (
      !Array.isArray(topic.adaptation.missionIds) ||
      topic.adaptation.missionIds.some((id) => !missions.has(id))
    )
      throw new Error("Invalid history mission mapping: " + topic.id);
  }
  const citations = (ids) =>
    ids
      .map((id) => {
        const source = sources.get(id);
        return `[${source.number}](${source.url})`;
      })
      .join("、");
  function render(level) {
    const heading = "#".repeat(level);
    let text = data.introduction + "\n\n" + data.boundary + "\n\n";
    for (const [index, topic] of data.topics.entries()) {
      text += `${heading} ${String(index + 1).padStart(2, "0")} · ${topic.title}\n\n${topic.period}\n\n`;
      for (const paragraph of topic.paragraphs)
        text += paragraph.text + " " + citations(paragraph.sourceIds) + "\n\n";
      text += `**在ALL POWER中的改编：** ${topic.adaptation.text}\n\n相关任务：${topic.adaptation.missionIds.join("、")}\n\n`;
    }
    text += `${heading} 怎样使用这些历史资料\n\n${data.readingNote}\n\n${heading} 历史与游戏的边界\n\n${data.gameBoundary} ${citations(data.gameBoundarySourceIds)}\n\n${heading} 历史导读资料目录\n\n`;
    for (const source of sources.values())
      text += `${source.number}. [${source.title}](${source.url}) · ${source.publisher}\n`;
    return text + `\n资料核对：${data.reviewedOn}\n`;
  }
  const document = `# ${data.title}\n\n${rightsNotice}\n\n${render(2)}`;
  await writeFile(path.join(root, "docs/Black_Panther_History.md"), document);
  await writeFile(
    path.join(root, "public/ALL_POWER_Black_Panther_History.md"),
    document,
  );
  return {
    markdown: render(3),
    topicCount: data.topics.length,
    sourceCount: sources.size,
  };
}
