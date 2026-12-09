import { readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

export async function generateGameplay(root, archive, notice) {
  const read = async (file) =>
    JSON.parse(await readFile(path.join(root, file), "utf8"));
  const resources = await read("content/resource-gameplay.json");
  const community = await read("content/community-gameplay.json");
  const missionIds = new Set(archive.missions.map((mission) => mission.id));
  const validate = async (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.src === "string") {
      const target = path.resolve(root, "public", value.src);
      if (!target.startsWith(path.resolve(root, "public") + path.sep))
        throw new Error("Invalid gameplay image path");
      await access(target);
    }
    if (value.missionId && !missionIds.has(value.missionId))
      throw new Error(`Unknown gameplay mission: ${value.missionId}`);
    for (const id of value.missionIds || [])
      if (!missionIds.has(id))
        throw new Error(`Unknown community mission: ${id}`);
    for (const item of Object.values(value))
      if (item && typeof item === "object") await validate(item);
  };
  await validate(resources);
  await validate(community);
  for (const items of [
    resources.resources,
    resources.loops,
    resources.pressurePresets,
    community.projects,
    community.foundations,
  ]) {
    if (new Set(items.map((item) => item.id)).size !== items.length)
      throw new Error("Duplicate gameplay identifier");
  }
  if (resources.wantedLevels.length !== 6 || resources.watchLevels.length !== 5)
    throw new Error("Invalid pressure demonstration levels");
  for (const preset of resources.pressurePresets) {
    if (
      !Number.isInteger(preset.wanted) ||
      preset.wanted < 0 ||
      preset.wanted > 5 ||
      !Number.isInteger(preset.watch) ||
      preset.watch < 0 ||
      preset.watch > 4
    )
      throw new Error("Invalid pressure preset");
  }
  const missionLinks = (ids = []) =>
    ids
      .map(
        (id) =>
          `[${id}](https://pannic17.github.io/GD-AllPower/#/missions?mission=${id})`,
      )
      .join("、");
  let f1 =
    "# F1 · " +
    resources.title +
    "\n\n" +
    notice +
    resources.intro +
    "\n\n> " +
    resources.status +
    "\n\n";
  for (const item of resources.resources) {
    f1 += `## ${item.title} / ${item.english}\n\n${item.summary}\n\n**记录什么：** ${item.records}\n\n**玩家怎样参与：** ${item.choices}\n\n**边界：** ${item.boundary}\n\n**剧情示例：** ${item.example}\n\n${missionLinks([item.missionId])}\n\n`;
  }
  f1 += "## 一种美元，三种责任\n\n";
  for (const item of resources.accounts)
    f1 += `### ${item.title}\n\n${item.owner}\n\n${item.income}\n\n${item.spending}\n\n${item.limit}\n\n`;
  f1 +=
    "## 现场通缉、已知政治监视与案件\n\n这些状态分别记录。下面是阅读示意，不是已经确定的平衡参数或历史警务制度。\n\n";
  f1 +=
    "| 建议通缉级别 | 现场状态 |\n|---|---|\n" +
    resources.wantedLevels
      .map((text, index) => `| ${index} | ${text} |`)
      .join("\n") +
    "\n\n";
  f1 +=
    "**已知监视迹象：** " +
    resources.watchLevels.join(" → ") +
    "。暂无迹象不保证没有调查，机构之间也不共享全知进度。\n\n";
  for (const preset of resources.pressurePresets)
    f1 += `### ${preset.title}\n\n现场${preset.wanted}级；已知迹象为${resources.watchLevels[preset.watch]}；${preset.activeCase ? "存在" : "本示例未登记"}待处理案件。${preset.note}\n\n`;
  f1 += "## 资源循环\n\n";
  for (const loop of resources.loops)
    f1 += `### ${loop.title}\n\n${loop.steps.join(" → ")}\n\n${loop.text}\n\n`;
  f1 += "## 时间与结算\n\n";
  for (const item of resources.time)
    f1 += `### ${item.title}\n\n${item.text}\n\n`;
  f1 += "## 终章与遗产\n\n" + resources.ending + "\n";

  let f2 =
    "# F2 · " +
    community.title +
    "\n\n" +
    notice +
    community.subtitle +
    "\n\n> " +
    community.status +
    "\n\n" +
    community.intro.join("\n\n") +
    "\n\n";
  for (const [key, title] of [
    ["loop", "建设循环"],
    ["foundations", "四项运行基础"],
    ["steps", "从需求到运营"],
    ["accounts", "投入与权属"],
    ["operations", "日常运营"],
    ["choices", "建设中的选择"],
    ["eras", "社区与故事时代"],
  ]) {
    f2 += `## ${title}\n\n`;
    for (const item of community[key]) {
      f2 += `### ${item.title}${item.years ? `（${item.years}）` : ""}\n\n`;
      if (item.question) f2 += item.question + "\n\n";
      f2 += item.text + "\n\n";
      if (item.missionIds) f2 += missionLinks(item.missionIds) + "\n\n";
    }
  }
  f2 += "## 可建设项目\n\n";
  for (const project of community.projects) {
    f2 += `### ${project.title} / ${project.english}\n\n${project.need}\n\n`;
    for (const [key, label] of [
      ["space", "空间与设备"],
      ["people", "合适人手"],
      ["supply", "持续供应"],
      ["governance", "治理与问责"],
      ["funding", "运营支持"],
      ["outcome", "服务结果"],
      ["risk", "主要风险"],
    ])
      f2 += `**${label}：** ${project[key]}\n\n`;
    f2 += missionLinks(project.missionIds) + "\n\n";
  }
  f2 += `## ${community.planner.title}\n\n${community.planner.intro}\n\n项目规划分别检查空间、人手、供应、治理问责和运营支持。缺少任何一项时列出缺口；条件齐全只代表可准备试运行。危机情境下，只能准备条件允许的救援恢复，不以交互按钮取消M31或M60。\n\n${community.planner.boundary}\n\n`;
  f2 +=
    "## 尚待原型验证\n\n" +
    community.openQuestions.map((text) => "- " + text).join("\n") +
    "\n";
  for (const [name, text] of [
    ["Gameplay_Resources", f1],
    ["Community_Gameplay", f2],
  ]) {
    await writeFile(path.join(root, "docs", name + ".md"), text);
    await writeFile(
      path.join(root, "public", "ALL_POWER_" + name + ".md"),
      text,
    );
  }
  return {
    gameplayResources: resources.resources.length,
    communityProjects: community.projects.length,
  };
}
