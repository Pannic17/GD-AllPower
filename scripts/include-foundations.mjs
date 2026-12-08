import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function includeFoundations(markdown, root) {
  const start = "<!-- GAMEPLAY_FOUNDATIONS_START -->";
  const end = "<!-- GAMEPLAY_FOUNDATIONS_END -->";
  const sources = [
    [
      "docs/FOUNDATIONS.md",
      "conversation-foundations",
      "ALL_POWER_Foundations.md",
    ],
    [
      "docs/GAMEPLAY_SYSTEMS.md",
      "resource-systems",
      "ALL_POWER_Gameplay_Systems_V1.md",
    ],
  ];
  let appendix = start + "\n\n";
  for (const [file, anchor, output] of sources) {
    const source =
      (await readFile(path.join(root, file), "utf8")).trimEnd() + "\n";
    if (!source.startsWith("# ALL POWER"))
      throw new Error("Invalid foundation document: " + file);
    await writeFile(path.join(root, "public", output), source);
    const body = source
      .replace(/^> ©[^\n]*\n\n/m, "")
      .replace(/^(#{1,5}) /gm, "#$1 ");
    appendix += '<a id="' + anchor + '"></a>\n\n' + body.trimEnd() + "\n\n";
  }
  appendix += end + "\n\n";
  const a = markdown.indexOf(start),
    b = markdown.indexOf(end);
  if (a >= 0 !== b >= 0 || (a >= 0 && b < a))
    throw new Error("Unbalanced foundation markers");
  if (a >= 0)
    markdown =
      markdown.slice(0, a) + markdown.slice(b + end.length).replace(/^\s*/, "");
  const narrative = markdown.indexOf("<!-- NARRATIVE_EXPANSION_START -->");
  if (narrative < 0)
    throw new Error("Narrative expansion insertion point missing");
  markdown =
    markdown.slice(0, narrative).trimEnd() +
    "\n\n" +
    appendix +
    markdown.slice(narrative);
  if (!markdown.includes("](#conversation-foundations)"))
    markdown = markdown.replace(
      "- [逐任务完整剧情扩写]",
      "- [前序讨论与基础文档](#conversation-foundations)\n- [游戏资源与机制提案](#resource-systems)\n- [逐任务完整剧情扩写]",
    );
  return markdown;
}
