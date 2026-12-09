export type PowerPhase = "before" | "after";
export type PowerAxisId = "administration" | "community" | "operations";
export type PowerActorId = "C01" | "C02" | "C03" | "C04";
export type PowerActor = {
  characterId: PowerActorId;
  status: string;
  presence: "active" | "limited" | "lost";
  source: string;
  explanation: string;
  missionIds: string[];
  influence: Record<PowerAxisId, 0 | 1 | 2 | 3>;
};
export type PowerSnapshot = {
  title: string;
  missionLabel: string;
  leader: string;
  explanation: string;
  hub: string;
  hubNote: string;
  actors: PowerActor[];
  impacts: { axis: PowerAxisId; title: string; text: string }[];
  missionIds: string[];
};

export const powerAxes = [
  { id: "administration", title: "行政与协调", color: "#91a4b1" },
  { id: "community", title: "群众与经济", color: "#83ac96" },
  { id: "operations", title: "行动与地下网络", color: "#c2a276" },
] as const;
export const powerLevelLabels = [
  "受限或中断",
  "间接影响",
  "重要支点",
  "主要支点",
];

const golden: PowerSnapshot = {
  title: "黄金时代：四种权威暂时合作",
  missionLabel: "M11—M19 / 1966—1967",
  leader: "Trey领导；Robert、Franklin与Ed分工合作。",
  explanation:
    "最高主席的号召、中央行政、社区财政与行动力量共同支撑组织。四种权力来源能够合作，也为后来的分歧留下基础。",
  hub: "同一个党，不同的权力来源",
  hubNote: "连接表示彼此依存与协商，不是四人之间的行政命令链。",
  actors: [
    {
      characterId: "C01",
      status: "最高主席",
      presence: "active",
      source: "政治方向与精神号召",
      explanation:
        "Trey提供共同方向和政治象征，使不同部门愿意暂时合作；个人威望不能替代财政、人员和居民的具体授权。",
      missionIds: ["M11", "M18"],
      influence: { administration: 2, community: 2, operations: 1 },
    },
    {
      characterId: "C02",
      status: "执行主席",
      presence: "active",
      source: "中央行政与组织协调",
      explanation:
        "Robert维持会议、职责和跨部门执行。行政职务提供协调通路，却不让他自动拥有Franklin的群众网络或Ed的行动力量。",
      missionIds: ["M11", "M18"],
      influence: { administration: 3, community: 1, operations: 1 },
    },
    {
      characterId: "C03",
      status: "社区与财政",
      presence: "active",
      source: "公共服务、财政与群众联系",
      explanation:
        "Franklin通过持续服务、资源安排和社区联系建立权威。居民的信任不是可由中央职务直接转移给另一人的资产。",
      missionIds: ["M15", "M16", "M18"],
      influence: { administration: 1, community: 3, operations: 1 },
    },
    {
      characterId: "C04",
      status: "国防与行动",
      presence: "active",
      source: "行动人员与街头动员",
      explanation:
        "Ed掌握行动力量与街头联系。行动能力在早期可以服务自卫与共同工作，不能因此把后来的犯罪化写成创党时的共同纲领。",
      missionIds: ["M13", "M18"],
      influence: { administration: 1, community: 1, operations: 3 },
    },
  ],
  impacts: [
    {
      axis: "administration",
      title: "方向与执行相互配合",
      text: "Trey的号召与Robert的行政协调暂时相互支持。",
    },
    {
      axis: "community",
      title: "公共服务积累信任",
      text: "早餐、社区建设和财政安排形成可见的群众基础。",
    },
    {
      axis: "operations",
      title: "行动力量参与共同任务",
      text: "动员依赖合作，不能把即时执行能力等同于全面领导权。",
    },
  ],
  missionIds: ["M11", "M18", "M19"],
};

const vacancy: PowerSnapshot = {
  title: "Trey入狱后：三种实际权力并存",
  missionLabel: "M19—M30 / 1967—1969",
  leader: "Robert第一次接管；Franklin与Ed仍有各自的权力基础。",
  explanation:
    "最高精神领袖缺席，使此前被合作关系掩盖的问题进入台前。行政上的接管，并不自动消除财政自主与行动网络之间的分歧。",
  hub: "中央行政、群众经济与行动力量",
  hubNote: "三方既需要彼此，也会争论资源用途和组织方向。",
  actors: golden.actors.map((actor): PowerActor => {
    if (actor.characterId === "C01")
      return {
        ...actor,
        status: "入狱，直接工作受限",
        presence: "limited",
        source: "仍然存在的政治象征",
        explanation:
          "Trey入狱后不能照常主持现场工作，但其象征与支持者仍影响党内判断。图中受限不表示其政治影响完全消失。",
        missionIds: ["M19"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "第一次接管",
        explanation:
          "Robert承担中央行政和整合责任，需要同Franklin的财政网络及Ed的行动力量协调；他的职位不等于对所有社会资源的完整控制。",
        missionIds: ["M20", "M30"],
      };
    if (actor.characterId === "C03")
      return {
        ...actor,
        status: "群众与财政自主",
        explanation:
          "Franklin以社区建设、公共服务与财政能力积累群众权威。这既支撑中央工作，也使地方网络能够提出自己的要求。",
        missionIds: ["M20", "M30"],
      };
    return {
      ...actor,
      status: "行动力量支点",
      explanation:
        "Ed的行动人员与街头联系成为三方竞争中的独立筹码，仍不能据此把他写成这一阶段已经正式取代Robert。",
      missionIds: ["M20"],
    };
  }),
  impacts: [
    {
      axis: "administration",
      title: "行政责任集中于Robert",
      text: "接管带来协调义务，也使他承受整合失败的政治压力。",
    },
    {
      axis: "community",
      title: "Franklin拥有独立基础",
      text: "群众与财政并非中央行政能够随时重新分配的附属品。",
    },
    {
      axis: "operations",
      title: "行动能力成为谈判筹码",
      text: "Ed能否配合影响执行，但行动强不等于群众支持更多。",
    },
  ],
  missionIds: ["M19", "M20", "M30"],
};

const blackwoodAfter: PowerSnapshot = {
  title: "Blackwood灾难：失去的是一套社会基础",
  missionLabel: "M31—M33 / 1969",
  leader: "Robert仍在第一次接管阶段；Franklin此时仍存活。",
  explanation:
    "M31破坏Blackwood的设施、供给与合作经济。原本依靠这些项目形成的权力平衡被改写；医护、居民联系、技能与重建意愿并不因此全部归零。",
  hub: "Blackwood Massacre / 社区建设遭到重创",
  hubNote: "灾难改变资源依赖与谈判位置，不会在M31自动完成最高领导人的交接。",
  actors: vacancy.actors.map((actor): PowerActor => {
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "接管与救援压力",
        explanation:
          "Robert仍承担中央行政责任，救援、重建与资源协调增加其政治负担。这是责任压力上升，不是M31便被正式撤换。",
        missionIds: ["M31", "M32"],
        influence: { administration: 3, community: 1, operations: 1 },
      };
    if (actor.characterId === "C03")
      return {
        ...actor,
        status: "仍存活，经济基础受损",
        source: "受灾后的社区联系与重建网络",
        explanation:
          "Franklin仍在场，公共设施和合作经济受损削弱其资源基础。他与居民、志愿者及盟友的联系仍能支持重建和彩虹联盟。Franklin遇害是之后的M34。",
        missionIds: ["M31", "M32", "M33", "M34"],
        influence: { administration: 1, community: 2, operations: 1 },
      };
    if (actor.characterId === "C04")
      return {
        ...actor,
        status: "相对议价能力抬升",
        source: "行动与地下网络的可调动资源",
        explanation:
          "合法经济受损后，其他部门可能更依赖Ed能够调动的人手和网络。这表示相对依赖改变，并不证明其犯罪收入绝对增加，也不表示他在M31已经接任。",
        missionIds: ["M31", "M38", "M39"],
        influence: { administration: 1, community: 1, operations: 3 },
      };
    return actor;
  }),
  impacts: [
    {
      axis: "administration",
      title: "救援与整合压力增加",
      text: "Robert要回应灾难和重建，行政责任继续存在。",
    },
    {
      axis: "community",
      title: "设施与财政基础受损",
      text: "Franklin尚存活；物质损失不等于所有社会关系清零。",
    },
    {
      axis: "operations",
      title: "地下网络的相对位置改变",
      text: "对Ed资源的依赖可能加深，不代表犯罪收入必然绝对增加。",
    },
  ],
  missionIds: ["M31", "M32", "M33", "M34"],
};

const blackwoodBefore: PowerSnapshot = {
  ...vacancy,
  title: "灾难之前：建设中的Blackwood",
  missionLabel: "M30 / 1969",
  explanation:
    "社区项目与合作经济为Franklin提供群众和财政支点；Robert组织协调，Ed掌握行动网络。观察灾难前后，可以分清设施损失、领导责任与相对资源依赖。",
  hub: "Blackwood / 社区与合作经济形成支点",
  hubNote: "选择“灾难之后”，查看M31改变了哪些关系。",
  missionIds: ["M30", "M31"],
};

const dark: PowerSnapshot = {
  title: "Franklin遇害之后：失去关键组织者",
  missionLabel: "M34—M42 / 1969—1970",
  leader: "M34是Franklin遇害；Ed在M38开始实际掌权。",
  explanation:
    "群众联盟失去关键联络者，组织同时面临司法压力与内部暴力。Ed的犯罪化发展进一步侵蚀公共服务和信任，不能用可动用现金增加代替组织整体发展。",
  hub: "M34的失去 → 司法危机 → M38的实际掌权",
  hubNote: "这是一段发展过程，不是把Franklin之死与Ed接管挤成同一时刻。",
  actors: blackwoodAfter.actors.map((actor): PowerActor => {
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "司法与组织责任牵制",
        source: "受牵制的中央行政与责任路线",
        explanation:
          "Robert受到司法与组织危机牵制，既有行政地位难以自动维持整合。他的责任路线仍在，不能将其视为已经离城。",
        missionIds: ["M37", "M38", "M46"],
        influence: { administration: 1, community: 1, operations: 0 },
      };
    if (actor.characterId === "C03")
      return {
        ...actor,
        status: "M34遇害",
        presence: "lost",
        source: "遗留的社区联系，不再由本人协调",
        explanation:
          "Franklin不再能够亲自维持联盟。先前共同工作留下的人、技能和信任仍可能继续存在，但没有任何人能自动继承他的全部群众权威。",
        missionIds: ["M34", "M35"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    if (actor.characterId === "C04")
      return {
        ...actor,
        status: "M38起实际领导",
        source: "行动控制与地下经济依赖",
        explanation:
          "Ed在M38接管实际领导并扩大地下经济。其控制力与组织获得居民信任的能力需要分开看：资源可以暂时增加，伤害、案件和疏离也会累积。",
        missionIds: ["M38", "M39"],
        influence: { administration: 3, community: 1, operations: 3 },
      };
    return actor;
  }),
  impacts: [
    {
      axis: "administration",
      title: "统一协调受损",
      text: "司法危机与内部暴力削弱组织的公共责任和合作。",
    },
    {
      axis: "community",
      title: "联盟失去关键组织者",
      text: "关系遗产仍可能存续，但Franklin本人已无法协调。",
    },
    {
      axis: "operations",
      title: "行动控制不能替代合法性",
      text: "Ed的实际掌权伴随犯罪依赖和具体伤害。",
    },
  ],
  missionIds: ["M34", "M35", "M37", "M38", "M39"],
};

const returned: PowerSnapshot = {
  title: "Trey归来：权威重组与重建",
  missionLabel: "M43—M49 / 1970—1972",
  leader: "M43获释、M44访华、M45驱逐Ed；Trey第二次领导随后展开。",
  explanation:
    "Trey的归来重新聚拢支持，但没有立刻修复先前的伤害。Robert在Two Lines的方案被否决后仍留在新迦太基；社区重建需要重新建立规则、人员与供给。",
  hub: "获释不等于当日完成权力交接",
  hubNote: "M45驱逐Ed是关键转折，组织随后推进整顿与第二共同体。",
  actors: golden.actors.map((actor): PowerActor => {
    if (actor.characterId === "C01")
      return {
        ...actor,
        status: "M45后第二次领导",
        explanation:
          "Trey借助个人威望与重建方向整合组织，并在M45驱逐Ed。共同体能否持续，仍需要居民参与、公共服务和实际制度，不能只依赖其个人裁决。",
        missionIds: ["M43", "M44", "M45", "M49"],
        influence: { administration: 3, community: 2, operations: 2 },
      };
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "路线被否决，仍留城",
        explanation:
          "Robert经历司法牵制与Two Lines的路线失败，逐渐淡出核心。他尚未前往好莱坞，直到M60组织覆灭后才完成离城告别。",
        missionIds: ["M46", "M47", "M48", "E01"],
        influence: { administration: 1, community: 1, operations: 0 },
      };
    if (actor.characterId === "C03")
      return {
        ...actor,
        status: "M34遇害，遗产仍在",
        presence: "lost",
        source: "被保留下来的社区经验与联系",
        explanation:
          "第二共同体可以承接部分社区经验，却不能恢复Franklin本人的协调能力，或让他的死亡变成可被建设进度抹去的损失。",
        missionIds: ["M34", "M49"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    return {
      ...actor,
      status: "M45被驱逐",
      presence: "lost",
      source: "仍需处理的地下依赖与既有伤害",
      explanation:
        "Ed被驱逐出党后，不再被画作重建时期的正式党内权力支点。地下依赖、受害者损失和信任破裂仍需要处理，不能在他离开时全部清零。",
      missionIds: ["M39", "M45"],
      influence: { administration: 0, community: 0, operations: 0 },
    };
  }),
  impacts: [
    {
      axis: "administration",
      title: "最高权威重新整合",
      text: "Trey重返领导，不等于所有制度和分歧已自动解决。",
    },
    {
      axis: "community",
      title: "服务与自治需要重建",
      text: "保留下来的经验是起点，供给、问责和信任需要持续修复。",
    },
    {
      axis: "operations",
      title: "驱逐Ed不等于伤害清零",
      text: "重建必须处理地下依赖和过去行动的具体后果。",
    },
  ],
  missionIds: ["M43", "M44", "M45", "M47", "M49"],
};

const lastChairman: PowerSnapshot = {
  title: "Trey死后：Robert第二次接管与最后整合",
  missionLabel: "M55—M59 / 1972",
  leader: "M55 Trey遇害，M56葬礼；M57 Robert应邀正式第二次接管。",
  explanation:
    "共同领袖的死亡促成最后一次团结。Simone与幸存干部邀请仍留在新迦太基的Robert重新承担整合责任；他到M57才正式接管，并与Simone主持最后行动，而非从M55便自动继承Trey的全部权威。",
  hub: "Robert重新整合中央，Simone连接行动与建设",
  hubNote:
    "Simone仍为行动事务部长，不增设最高主席；Leon组织老兵行动，UPF及社区伙伴保留自己的组织、授权和判断。",
  actors: returned.actors.map((actor): PowerActor => {
    if (actor.characterId === "C01")
      return {
        ...actor,
        status: "M55遇害，不再亲自领导",
        presence: "lost",
        source: "共同记忆与政治遗产",
        explanation:
          "Trey死于与街头犯罪势力有关的事件，不能自动写成Hale直接策划。他的葬礼与政治遗产促成重新集结，但本人已不再主持决定，也没有人自动获得同等精神权威。",
        missionIds: ["M55", "M56"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "M57第二次接管",
        presence: "active",
        source: "幸存干部邀请与最后政治整合",
        explanation:
          "Robert此前淡出核心但始终留城。M56葬礼后，Simone与幸存干部邀请他重新承担责任，M57正式第二次接管。他协调中央、社区与联盟，与Simone主持最后革命；行政能力不能替代Trey的精神权威，也不能取消伙伴的独立授权。直到M60组织覆灭后，他才在E01离城。",
        missionIds: ["M56", "M57", "M59", "M60", "E01"],
        influence: { administration: 3, community: 1, operations: 1 },
      };
    if (actor.characterId === "C03")
      return {
        ...actor,
        status: "M34遇害，遗留网络继续分流",
        presence: "lost",
        source: "社区项目与跨群体合作的遗产",
        explanation:
          "Franklin留下的项目、联络人和合作经验可能支持最后动员，但本人早已遇害。Robert和Simone必须重新争取各方的承诺，不能把他的群众权威当作可直接继承的资源。",
        missionIds: ["M34", "M49", "M59"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    return {
      ...actor,
      status: "仍被驱逐，未恢复党内职务",
      presence: "lost",
      source: "党外的旧部与地下关系",
      explanation:
        "Ed在M45被驱逐。M56中他可能表达哀悼，这不等于复职、重新进入中央或自动支持全部终章路线。他的最终去向及旧部活动按相应剧情处理，不能把被驱逐误写成死亡。",
      missionIds: ["M45", "M56", "M60"],
      influence: { administration: 0, community: 0, operations: 0 },
    };
  }),
  impacts: [
    {
      axis: "administration",
      title: "Robert重新承担整合",
      text: "M57的邀请与正式接管恢复最后协调，不能弥补所有领导权与路线分歧。",
    },
    {
      axis: "community",
      title: "遗产需要重新获得承诺",
      text: "Simone连接社区建设与现场工作；居民、工会与UPF伙伴仍有自己的授权和退出条件。",
    },
    {
      axis: "operations",
      title: "最后行动依靠多方协作",
      text: "Leon组织M58老兵进军，Robert与Simone推动M59。Ed旧部不因葬礼而自动恢复为党的行动部门。",
    },
  ],
  missionIds: ["M55", "M56", "M57", "M58", "M59"],
};

const dissolved: PowerSnapshot = {
  title: "组织覆灭：不再存在统一中央",
  missionLabel: "M60 → E01、E08 / 1972及以后",
  leader: "Robert的最后任期结束；没有统一PLP继任者。",
  explanation:
    "五条互斥终章均汇入M60。中央无法继续代表所有旧成员，社区项目、合作社与街头派系分别延续或停止；个人影响力与组织领导权自此分开。Robert完成最后责任后才赴好莱坞，Simone在所有路线存活。",
  hub: "统一PLP结束，人物与社会遗产分别延续",
  hubNote:
    "以下档位只说明遗产的间接影响，不代表仍有现任中央或党内命令链。Simone不会自动成为新的最高领袖，UPF也不自动改为她的下属。",
  actors: lastChairman.actors.map((actor): PowerActor => {
    if (actor.characterId === "C02")
      return {
        ...actor,
        status: "最后任期结束，E01离城",
        presence: "limited",
        source: "个人保存的档案与幸存关系",
        explanation:
          "M60后已没有可由Robert继续主持的统一中央。执行主席成为过去的组织身份；他整理党报、照片与会议记录，在E01完成告别并赴好莱坞发展编剧事业，而非提前离城或任命新的统一继承者。",
        missionIds: ["M60", "E01"],
        influence: { administration: 0, community: 1, operations: 0 },
      };
    if (actor.characterId === "C04")
      return {
        ...actor,
        status: "仍无党内职务，旧部可独立活动",
        source: "分流的街头网络，非统一党部门",
        explanation:
          "组织解体不表示所有地下关系同时消失。Ed旧部可能以独立街头力量活动，但不能据此宣称Ed重新接管了统一PLP，也不预定他在所有路线具有同一种命运。",
        missionIds: ["M60", "E08"],
        influence: { administration: 0, community: 0, operations: 1 },
      };
    return {
      ...actor,
      status:
        actor.characterId === "C01"
          ? "M55遇害，政治记忆仍在"
          : "M34遇害，社区遗产分流",
      source: "由幸存者保存的经验、记忆与联系",
      explanation:
        "人物已经遇害，不能作为现任领袖重新发号施令。部分参与者可能保存其政治经验、社区联系与档案；这些遗产分别属于幸存者和独立项目，不等于统一政党恢复。",
      missionIds: [actor.characterId === "C01" ? "M55" : "M34", "M60", "E08"],
      influence: { administration: 0, community: 1, operations: 0 },
    };
  }),
  impacts: [
    {
      axis: "administration",
      title: "统一领导权终止",
      text: "中央不再延续，没有新的最高主席或统一继任者；Robert在E01才完成离城。",
    },
    {
      axis: "community",
      title: "公共生活有各自去向",
      text: "部分合作社、诊所与居民联系可独立存续，资产按权属处理，不自动归Simone所有。",
    },
    {
      axis: "operations",
      title: "行动网络裂化为独立力量",
      text: "昔日党员、旧部与街头组织各走自己的道路；持续存在的犯罪势力不代表旧党恢复。",
    },
  ],
  missionIds: ["M60", "E01", "E08"],
};

export const powerStages = [
  { id: "golden", label: "四方合作", snapshot: golden },
  { id: "vacancy", label: "Trey入狱", snapshot: vacancy },
  { id: "blackwood", label: "Blackwood灾难", snapshot: blackwoodAfter },
  { id: "dark", label: "Franklin之后", snapshot: dark },
  { id: "return", label: "Trey归来", snapshot: returned },
  { id: "last", label: "Trey死后", snapshot: lastChairman },
  { id: "dissolved", label: "组织覆灭", snapshot: dissolved },
] as const;

export function getPowerSnapshot(
  stageId: string,
  phase: PowerPhase = "after",
): PowerSnapshot {
  if (stageId === "blackwood")
    return phase === "before" ? blackwoodBefore : blackwoodAfter;
  return powerStages.find((stage) => stage.id === stageId)?.snapshot ?? golden;
}
