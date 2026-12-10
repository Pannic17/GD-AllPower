import { readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

export async function generateGameplay(root, archive, notice) {
  const read = async (file) =>
    JSON.parse(await readFile(path.join(root, file), "utf8"));
  const resources = await read("content/resource-gameplay.json");
  const core = await read("content/core-action-levels.json");
  const community = await read("content/community-gameplay.json");
  const construction = await read("content/construction-sandbox.json");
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
    community.projects,
    community.foundations,
  ]) {
    if (new Set(items.map((item) => item.id)).size !== items.length)
      throw new Error("Duplicate gameplay identifier");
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
  if (
    !Array.isArray(core.wantedNotes) ||
    !core.wantedNotes.length ||
    core.wantedNotes.some(
      (note) => !note.title?.trim() || !note.text?.trim(),
    ) ||
    !core.levelCoda?.english?.trim() ||
    !Array.isArray(core.levelCoda.lines) ||
    core.levelCoda.lines.length !== 2 ||
    core.levelCoda.lines.some((line) => !line.trim())
  )
    throw new Error("Missing merged wanted notes or closing lines");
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
  const money = resources.moneySystem;
  if (
    !money?.title ||
    !money.intro ||
    money.flow?.length !== 3 ||
    money.accounts?.map((account) => account.id).join("|") !==
      "personal|organization" ||
    money.accounts.some(
      (account) =>
        !account.summary ||
        !account.income ||
        !account.uses?.length ||
        !account.boundary,
    ) ||
    !money.storyFunding?.title ||
    !money.storyFunding.text ||
    !money.storyFunding.boundary ||
    money.rules?.length !== 4 ||
    !money.closing ||
    community.accounts.length !== 2
  )
    throw new Error(
      "Money systems must consistently describe personal and organization funds",
    );
  if (
    !Number.isSafeInteger(construction.initialFunds) ||
    construction.initialFunds <= 0 ||
    !Number.isSafeInteger(construction.personalExpense) ||
    construction.personalExpense <= 0 ||
    construction.personalExpense > construction.initialFunds ||
    construction.projects?.map((project) => project.id).join("|") !==
      "clinic|kitchen|housing"
  )
    throw new Error("Invalid construction sandbox budget or projects");
  for (const project of construction.projects) {
    if (project.stages?.length !== 3 || project.stages[0].threshold !== 0)
      throw new Error("Construction projects require three ascending stages");
    for (const [index, stage] of project.stages.entries()) {
      if (
        !stage.title ||
        !stage.description ||
        !stage.capacity ||
        !Number.isSafeInteger(stage.threshold) ||
        stage.threshold < 0 ||
        (index > 0 && stage.threshold <= project.stages[index - 1].threshold) ||
        typeof stage.image !== "string"
      )
        throw new Error("Invalid construction stage");
      const target = path.resolve(root, "public", stage.image);
      if (!target.startsWith(path.resolve(root, "public") + path.sep))
        throw new Error("Invalid construction image path");
      await access(target);
    }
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
    if (system.id === "wanted") {
      f1 += "#### 追捕与政治关注的边界\n\n";
      for (const note of core.wantedNotes)
        f1 += `**${note.title}：** ${note.text}\n\n`;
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
    `\n\n> **${core.levelCoda.lines.join(" ")}**\n\n`;
  f1 += `## ${money.title} / ${money.english}\n\n${money.intro}\n\n`;
  f1 += "### 资金流向\n\n";
  for (const step of money.flow) f1 += `**${step.title}：** ${step.text}\n\n`;
  for (const account of money.accounts)
    f1 += `### ${account.title}\n\n${account.summary}\n\n**资金进入：** ${account.income}\n\n**用途：**\n\n${account.uses.map((use) => "- " + use).join("\n")}\n\n${account.boundary}\n\n`;
  f1 += `### 资金分配与建设沙盘\n\n${construction.intro}\n\n本轮网页示例预算为 $${construction.initialFunds.toLocaleString("en-US")}，全部先进入个人资金。玩家选择转入组织的金额，再用组织余额分批建设项目；个人生活与交通示例每次支出 $${construction.personalExpense}，只扣除个人资金。\n\n`;
  f1 +=
    "项目累计投入与个人已消费是支出统计，不是额外账户。每次建设实际扣除组织资金，三个项目分别保留投入进度，达到下列累计金额时切换相应阶段图片。预算有限，不能一次完成所有项目；重新分配可重置这一轮网页沙盘。\n\n";
  for (const project of construction.projects) {
    f1 += `#### ${project.title}\n\n${project.summary}\n\n| 建设阶段 | 累计投入（网页示例） | 场所条件 |\n| --- | ---: | --- |\n`;
    for (const stage of project.stages)
      f1 += `| ${stage.title} | $${stage.threshold.toLocaleString("en-US")} | ${stage.description} |\n`;
    f1 += "\n";
  }
  f1 += `${construction.note} 沙盘不推进正式剧情，也不自动改变通缉、监视或声望。\n\n`;
  f1 += `### ${money.storyFunding.title}\n\n${money.storyFunding.text}\n\n${money.storyFunding.boundary}\n\n`;
  for (const rule of money.rules) f1 += `**${rule.title}：** ${rule.text}\n\n`;
  f1 += `> ${money.closing}\n\n网页沙盘中的金额与阶段阈值只用于理解分配和建设，不代表正式任务价格或筹款门槛。\n\n`;
  f1 += "## 其他行动资源与系统联系\n\n";
  for (const item of resources.resources.filter(
    (resource) => resource.id !== "money",
  )) {
    f1 += `## ${item.title} / ${item.english}\n\n${item.summary}\n\n**记录什么：** ${item.records}\n\n**玩家怎样参与：** ${item.choices}\n\n**边界：** ${item.boundary}\n\n**剧情示例：** ${item.example}\n\n${missionLinks([item.missionId])}\n\n`;
  }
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
