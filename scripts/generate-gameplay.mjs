import { readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

export async function generateGameplay(root, archive, notice) {
  const read = async (file) =>
    JSON.parse(await readFile(path.join(root, file), "utf8"));
  const resources = await read("content/resource-gameplay.json");
  const core = await read("content/core-action-levels.json");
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
  await validate(core);
  await validate(resources);
  await validate(community);
  for (const items of [
    core.scenarios,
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
      preset.watch < 1 ||
      preset.watch > 5
    )
      throw new Error("Invalid pressure preset");
  }
  if (
    core.systems.map((system) => system.id).join(",") !==
      "wanted,surveillance,reputation" ||
    core.systems.some(
      (system) =>
        system.levels.map((level) => level.value).join(",") !==
        (system.id === "wanted" ? "0,1,2,3,4,5" : "1,2,3,4,5"),
    )
  )
    throw new Error("Invalid core action level ladders");
  const watchTitles = core.systems
    .find((system) => system.id === "surveillance")
    .levels.map((level) => level.title);
  if (watchTitles.join("|") !== resources.watchLevels.join("|"))
    throw new Error("Surveillance scales must share the same names");
  for (const system of core.systems.filter(
    (system) => system.id !== "wanted",
  )) {
    const guide = system.changeGuide;
    if (
      !guide ||
      typeof guide.timing !== "string" ||
      !guide.timing.trim() ||
      typeof guide.boundary !== "string" ||
      !guide.boundary.trim()
    )
      throw new Error("Missing level-change timing or boundary");
    for (const direction of ["increase", "decrease"]) {
      if (
        !Array.isArray(guide[direction]) ||
        !guide[direction].length ||
        guide[direction].some((item) =>
          ["title", "description", "source"].some(
            (key) => typeof item[key] !== "string" || !item[key].trim(),
          ),
        )
      )
        throw new Error("Incomplete level-change actions");
    }
  }
  if (
    core.systems
      .find((system) => system.id === "reputation")
      .levels.some(
        (level) =>
          typeof level.monitoringImpact !== "string" ||
          !level.monitoringImpact.trim(),
      )
  )
    throw new Error(
      "Missing political attention explanation for community reputation",
    );
  if (
    core.reputationResponses.map((item) => item.value).join(",") !==
      "1,2,3,4,5" ||
    core.reputationResponses.some((item) =>
      [
        "community",
        "allianceEducation",
        "governmentBusiness",
        "fbiPolice",
      ].some((key) => typeof item[key] !== "string" || !item[key].trim()),
    )
  )
    throw new Error("Incomplete group reactions for unified reputation");
  if (
    core.monitoringResponses.map((item) => item.value).join(",") !==
      "1,2,3,4,5" ||
    core.monitoringResponses.some(
      (item) => !item.governmentBusiness || !item.fbiPolice,
    )
  )
    throw new Error("Incomplete institutional monitoring responses");
  for (const scenario of core.scenarios)
    if (
      !["reading", "story-stage"].includes(scenario.kind) ||
      (scenario.kind === "story-stage" &&
        (!missionIds.has(scenario.missionId) || !scenario.stageLabel)) ||
      !Number.isInteger(scenario.values.surveillance) ||
      scenario.values.surveillance < 1 ||
      scenario.values.surveillance > 5 ||
      Object.keys(scenario.values).sort().join("|") !==
        "reputation|surveillance" ||
      !Number.isInteger(scenario.values.reputation) ||
      scenario.values.reputation < 1 ||
      scenario.values.reputation > 5
    )
      throw new Error("Invalid core action scenario");
  if (
    core.scenarios.filter((item) => item.kind === "story-stage").length !== 8 ||
    core.scenarios.filter((item) => item.kind === "reading").length !== 4
  )
    throw new Error(
      "Core action presets require eight story stages and four reading examples",
    );
  const bombingPreset = core.scenarios.find(
    (item) => item.kind === "story-stage" && item.missionId === "M31",
  );
  if (
    !bombingPreset ||
    bombingPreset.values.surveillance !== 1 ||
    bombingPreset.values.reputation !== 5
  )
    throw new Error(
      "The confirmed post-bombing snapshot must have monitoring one and reputation five",
    );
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
  f1 += `## ${core.title}\n\n${core.intro}\n\n> ${core.boundary}\n\n`;
  for (const system of core.systems) {
    f1 += `> ${system.interactionHelp}\n\n`;
    f1 += `### ${system.title} / ${system.english}\n\n${system.summary}\n\n${system.question}\n\n**记录范围：** ${system.scope}\n\n`;
    if (system.changeGuide) {
      for (const [direction, label] of [
        ["increase", "如何提高"],
        ["decrease", "如何降低"],
      ])
        f1 += `#### ${label}${system.title}\n\n${system.changeGuide[direction].map((item) => `- **${item.title}（${item.source}）：** ${item.description}`).join("\n")}\n\n`;
      f1 += `**何时变化：** ${system.changeGuide.timing}\n\n**机制说明：** ${system.changeGuide.boundary}\n\n`;
    } else
      f1 += `**上升原因：**\n\n${system.raise.map((text) => "- " + text).join("\n")}\n\n**回应与修复：**\n\n${system.lower.map((text) => "- " + text).join("\n")}\n\n`;
    f1 += `${system.boundary}\n\n`;
    for (const item of system.levels) {
      f1 += `#### ${item.value}级 · ${item.title} / ${item.english}\n\n**可见表现：** ${item.scene}\n\n**直接影响：** ${item.effect}\n\n**怎样应对：** ${item.response}\n\n**规则边界：** ${item.limits}\n\n`;
      if (item.monitoringImpact)
        f1 += `**对监视的影响：** ${item.monitoringImpact}\n\n`;
      if (item.reputationImpact)
        f1 += `**对声望的影响：** ${item.reputationImpact}\n\n`;
    }
  }
  f1 +=
    "### 监视引起的两类机构反应\n\n监视由主角和政党共用，主要反映政府和商业、FBI和警方的反应。声望是另一项统一等级，不因监视选择自动扣减。\n\n";
  for (const item of core.monitoringResponses)
    f1 += `#### 监视${item.value}级\n\n**政府和商业：** ${item.governmentBusiness}\n\n**FBI和警方：** ${item.fbiPolice}\n\n`;
  f1 +=
    "### 人民支持与其他势力的评价\n\n主角与政党共用一个社区声望值，主要影响人民的信任、支持和参与。其他势力只改变评价与政治判断，资金、场地和交涉便利仍依具体关系、承诺与剧情决定。人民支持扩大可能被政府视为统治威胁，从而提高政治监视；这不是必然惩罚或固定数值公式，网页控件仍独立，M31已确认的1／5快照保持。\n\n";
  for (const item of core.reputationResponses)
    f1 += `#### 声望${item.value}级\n\n**社区内：** ${item.community}\n\n**联盟内和教育业：** ${item.allianceEducation}\n\n**政府和商业：** ${item.governmentBusiness}\n\n**FBI和警方：** ${item.fbiPolice}\n\n`;
  f1 += "### 监视与声望的情境组合\n\n";
  for (const item of core.scenarios)
    f1 += `#### ${item.title}\n\n${item.kind === "story-stage" ? `**剧情节点 · ${item.stageLabel}** ${missionLinks([item.missionId])}` : "**自由组合示例**"}\n\n监视${item.values.surveillance}级、统一声望${item.values.reputation}级。${item.description}\n\n${item.lesson}\n\n`;
  f1 +=
    core.comparison.map((text) => "- " + text).join("\n") +
    "\n\n" +
    core.closing +
    "\n\n## 其他行动资源与系统联系\n\n";
  for (const item of resources.resources) {
    f1 += `## ${item.title} / ${item.english}\n\n${item.summary}\n\n**记录什么：** ${item.records}\n\n**玩家怎样参与：** ${item.choices}\n\n**边界：** ${item.boundary}\n\n**剧情示例：** ${item.example}\n\n${missionLinks([item.missionId])}\n\n`;
  }
  f1 += "## 一种美元，三种责任\n\n";
  for (const item of resources.accounts)
    f1 += `### ${item.title}\n\n${item.owner}\n\n${item.income}\n\n${item.spending}\n\n${item.limit}\n\n`;
  f1 +=
    "## 即时通缉与持续政治关注\n\n通缉参考GTA：追捕结束星级清零，不生成犯罪记录。1—3星对当地声望的负面权重极小，4—5星会推高监视。网页中三项等级分别选择，通缉仅展示影响说明，不自动改动监视或声望；具体权重仍待验证。\n\n";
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
    f1 += `### ${preset.title}\n\n现场${preset.wanted}级；已知迹象为${resources.watchLevels[preset.watch - 1]}。${preset.note}\n\n`;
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
