export function renderHistoryIndex(markdown, data) {
  const records = new Map(data.histories.map((h) => [h.id, h]));
  const sources = new Map(data.sources.map((s) => [s.id, s]));
  const missions = new Map(data.missions.map((m) => [m.id, m]));
  if (
    records.size !== data.histories.length ||
    sources.size !== data.sources.length
  )
    throw new Error("Duplicate history or source ID");
  for (const h of records.values()) {
    if (
      !h.facts ||
      !h.place ||
      !h.topic ||
      !/^\d{4}(\.\d{2}){0,2}$/.test(h.date) ||
      !h.sourceIds.length ||
      h.sourceIds.some((id) => !sources.get(id)?.url.startsWith("https://"))
    )
      throw new Error("Incomplete historical record: " + h.id);
    if (
      !h.missionIds.length ||
      h.missionIds.some((id) => !missions.get(id)?.historyIds.includes(h.id))
    )
      throw new Error("Invalid mission reference: " + h.id);
  }
  for (const m of missions.values()) {
    if (m.historyIds.some((id) => !records.get(id)?.missionIds.includes(m.id)))
      throw new Error("Invalid history reference: " + m.id);
  }

  const heading = "| ID | 真实事件或时期 |";
  const start = markdown.indexOf(heading);
  const end = markdown.indexOf("### 医学线的事实边界", start);
  const sourceStart = markdown.indexOf("- **S01**", end);
  const sourceEnd = markdown.indexOf("原对话中的不可移植引用标记", sourceStart);
  if (start < 0 || end < 0 || sourceStart < 0 || sourceEnd < 0)
    throw new Error("Missing history index markers");
  const rows = [...records.values()]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((h) => [
      h.id,
      h.title,
      h.actualYears,
      h.place,
      h.facts.replaceAll("\n\n", "<br><br>"),
      h.missionIds.join("、"),
      h.adaptation,
      h.note,
      h.sourceIds.join("、"),
    ]);
  const table = [
    heading +
      " 实际年份 | 地点 | 史实记录 | 对应任务 | 映射性质 | 改编边界 | 参考来源 |",
    "|" + "---|".repeat(9),
    ...rows.map((cells) => "| " + cells.join(" | ") + " |"),
  ].join("\n");
  const bibliography = [...sources.values()]
    .map(
      (s) =>
        "- **" +
        s.id +
        "** [" +
        s.title +
        "](" +
        s.url +
        ")" +
        (s.note ? "　" + s.note : ""),
    )
    .join("\n");
  return (
    markdown.slice(0, start).replace(/^\| (M\d\d) \| .*$/gm, (row, id) => {
      const m = missions.get(id);
      const cells = row.split("|");
      if (!m || cells.length !== 8) return row;
      cells[4] = " " + m.historicalNote + " ";
      cells[6] = " " + (m.historyIds.join("、") || "纯虚构 / 主题背景") + " ";
      return cells.join("|");
    }) +
    table +
    "\n\n" +
    markdown.slice(end, sourceStart) +
    bibliography +
    "\n\n" +
    markdown.slice(sourceEnd)
  );
}
