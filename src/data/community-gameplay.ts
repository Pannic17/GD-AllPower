import source from "../../content/community-gameplay.json";

export const communityGameplay = source;
export type CommunityProject = (typeof source.projects)[number];
export type CommunityFoundation = "space" | "people" | "supply" | "governance";
export interface CommunityPlanState {
  space: boolean;
  people: boolean;
  supply: boolean;
  governance: boolean;
  funded: boolean;
  crisis: boolean;
}
export interface CommunityPlanGap {
  id: CommunityFoundation | "funded";
  title: string;
  detail: string;
}
export interface CommunityPlanResult {
  status:
    | "preparing"
    | "funding-gap"
    | "trial-ready"
    | "crisis-blocked"
    | "recovery-ready";
  title: string;
  summary: string;
  missing: CommunityPlanGap[];
  actions: string[];
  canTrial: boolean;
}

export function createCommunityPlanState(): CommunityPlanState {
  return {
    space: true,
    people: false,
    supply: false,
    governance: false,
    funded: true,
    crisis: false,
  };
}

const foundations: CommunityFoundation[] = [
  "space",
  "people",
  "supply",
  "governance",
];
const labels: Record<CommunityFoundation, string> = {
  space: "落实空间与设备",
  people: "安排合适人手",
  supply: "建立持续供应",
  governance: "明确授权与问责",
};
const responses: Record<CommunityFoundation, string> = {
  space: "核对使用权、安全、设备与维修安排，再决定能承诺多大服务范围。",
  people: "补足专业岗位、轮班和休息，不能用现金或一般人数代替所需资格。",
  supply: "与供货和运输伙伴确认后续安排，考虑替代来源，必要时缩小承诺。",
  governance:
    "与居民、劳动者及专业人员商议权限、账目和申诉渠道，取得相应授权。",
};

export function computeCommunityPlan(
  project: CommunityProject,
  state: Readonly<CommunityPlanState>,
): CommunityPlanResult {
  const missing: CommunityPlanGap[] = foundations
    .filter((key) => !state[key])
    .map((key) => ({ id: key, title: labels[key], detail: project[key] }));
  if (!state.funded) {
    missing.push({
      id: "funded",
      title: "落实当期运营经费",
      detail: project.funding,
    });
  }
  const actions = foundations
    .filter((key) => !state[key])
    .map((key) => responses[key]);
  if (!state.funded) {
    actions.push(
      "核对账户归属、用途条件和下一期支出；协商资金或减少固定负担，不能随意挪用其他项目预算。",
    );
  }

  if (state.crisis) {
    return {
      status: missing.length ? "crisis-blocked" : "recovery-ready",
      title: missing.length ? "恢复工作仍有条件缺口" : "具备组织恢复工作的基础",
      summary: missing.length
        ? "先按已知损失安排联络、照护与安置，补足下列条件后再逐步恢复相应服务。已有联系和技能仍有价值，当前勾选不会消除剧情中的灾难。"
        : "可以与相关人员讨论恢复顺序、临时服务和维修。恢复仍需时间、实际损失核对和后续协商，不等于所有设施立即复原。",
      missing,
      actions: [
        "核对居民、医护、工人和合作供应的实际处境，分别安排可以承受的工作。",
        ...actions,
        "重建方案应公开产权、资金与安置条件，由相应权利人和参与者共同协商。",
      ],
      canTrial: false,
    };
  }

  if (missing.length) {
    const onlyFunding = missing.length === 1 && missing[0]?.id === "funded";
    return {
      status: onlyFunding ? "funding-gap" : "preparing",
      title: onlyFunding
        ? "基础具备，当期运营仍缺经费"
        : "仍在筹备，先回应瓶颈",
      summary: onlyFunding
        ? "场地、人手、供应和共同规则已经落实，但经费缺口仍会影响承诺。先协商预算或调整范围，再决定何时开门。"
        : "资金、房屋和人手不能互相抵消。先完成尚缺的具体安排，按能够持续履行的范围筹备服务。",
      missing,
      actions,
      canTrial: false,
    };
  }

  return {
    status: "trial-ready",
    title: "具备有限试运营条件",
    summary:
      "可以按已授权的范围尝试提供服务。可靠运行仍须经过实际使用、人员负担和供应记录检验，不能由勾选条件直接兑换收入或社区支持。",
    missing: [],
    actions: [
      "说明服务范围、开放安排和投诉方式，让居民知道可以期待什么。",
      "观察需求、轮班负担与物资消耗，公开下一周期已知的收支和承诺。",
      "听取反馈后再调整规模，培养接班人与替代供应，减少对Simone个人的依赖。",
    ],
    canTrial: true,
  };
}
