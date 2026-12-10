import source from "../../content/construction-sandbox.json";
import { transferToOrganization, type MoneyDemoState } from "./money-system";

export type ConstructionProjectId = "clinic" | "kitchen" | "housing";
export interface ConstructionStage {
  id: string;
  title: string;
  threshold: number;
  description: string;
  capacity: string;
  image: string;
}
export interface ConstructionProject {
  id: ConstructionProjectId;
  title: string;
  summary: string;
  stages: ConstructionStage[];
}
export interface ConstructionState extends MoneyDemoState {
  invested: Record<ConstructionProjectId, number>;
  personalSpent: number;
}
export interface ConstructionActionResult {
  state: ConstructionState;
  ok: boolean;
  message: string;
}

// All amounts describe a finite website sandbox, not historical prices or mission parameters.
export const constructionSandbox = source;
export const constructionProjects = source.projects as ConstructionProject[];
export const CONSTRUCTION_BUDGET = source.initialFunds;
export const PERSONAL_EXPENSE = source.personalExpense;
const projectIds: ConstructionProjectId[] = ["clinic", "kitchen", "housing"];
const isMoney = (value: number) => Number.isSafeInteger(value) && value >= 0;
const isAmount = (value: number) => Number.isSafeInteger(value) && value > 0;
const projectFor = (id: string) =>
  constructionProjects.find((project) => project.id === id);
const maximumFor = (id: ConstructionProjectId) =>
  projectFor(id)!.stages.at(-1)!.threshold;
const validState = (state: ConstructionState) => {
  if (
    !state ||
    !isMoney(state.personal) ||
    !isMoney(state.organization) ||
    !isMoney(state.personalSpent)
  )
    return false;
  if (
    !state.invested ||
    Object.keys(state.invested).length !== projectIds.length
  )
    return false;
  if (
    !projectIds.every(
      (id) =>
        Object.prototype.hasOwnProperty.call(state.invested, id) &&
        isMoney(state.invested[id]) &&
        state.invested[id] <= maximumFor(id),
    )
  )
    return false;
  const total =
    state.personal +
    state.organization +
    state.personalSpent +
    projectIds.reduce((sum, id) => sum + state.invested[id], 0);
  return Number.isSafeInteger(total) && total === CONSTRUCTION_BUDGET;
};
const reject = (
  state: ConstructionState,
  message: string,
): ConstructionActionResult => ({ state, ok: false, message });

export function createConstructionState(): ConstructionState {
  return {
    personal: CONSTRUCTION_BUDGET,
    organization: 0,
    invested: { clinic: 0, kitchen: 0, housing: 0 },
    personalSpent: 0,
  };
}

export function transferConstructionFunds(
  state: ConstructionState,
  amount: number,
): ConstructionActionResult {
  if (!validState(state))
    return reject(state, "沙盘资金状态无效，请重新分配。");
  const result = transferToOrganization(state, amount);
  if (!result.ok) return reject(state, result.message);
  return {
    state: { ...state, ...result.state },
    ok: true,
    message: "所选资金已转入组织，可以用于社区项目。",
  };
}

export function spendPersonalFunds(
  state: ConstructionState,
  amount = PERSONAL_EXPENSE,
): ConstructionActionResult {
  if (!validState(state))
    return reject(state, "沙盘资金状态无效，请重新分配。");
  if (!isAmount(amount)) return reject(state, "个人消费金额须为正整数。");
  if (amount > state.personal)
    return reject(state, "个人资金不足，这笔支出不会扣除组织资金。");
  return {
    state: {
      ...state,
      personal: state.personal - amount,
      personalSpent: state.personalSpent + amount,
    },
    ok: true,
    message: "个人生活与交通支出已从个人资金扣除，组织资金不变。",
  };
}

export function investInProject(
  state: ConstructionState,
  id: string,
  amount: number,
): ConstructionActionResult {
  if (!validState(state))
    return reject(state, "沙盘资金状态无效，请重新分配。");
  const project = projectFor(id);
  if (!project) return reject(state, "找不到这个建设项目。");
  if (!isAmount(amount)) return reject(state, "建设投入须为大于0的整数金额。");
  const invested = state.invested[project.id];
  const maximum = project.stages.at(-1)!.threshold;
  if (invested === maximum)
    return reject(state, "该项目已完成沙盘中的全部建设阶段，不再扣款。");
  if (amount > maximum - invested)
    return reject(
      state,
      `该项目最多还可投入${maximum - invested}美元，请调整金额。`,
    );
  if (amount > state.organization)
    return reject(state, "组织资金不足，请先决定从个人资金转入多少。");
  const nextInvested = invested + amount;
  const priorStage = selectConstructionStage(project, invested);
  const nextStage = selectConstructionStage(project, nextInvested);
  return {
    state: {
      ...state,
      organization: state.organization - amount,
      invested: { ...state.invested, [project.id]: nextInvested },
    },
    ok: true,
    message:
      priorStage.id === nextStage.id
        ? `已向${project.title}投入${amount}美元，累计投入保留，尚未达到下一阶段。`
        : `${project.title}已进入“${nextStage.title}”阶段，建设款已从组织资金扣除。`,
  };
}

export function selectConstructionStage(
  project: ConstructionProject,
  invested: number,
): ConstructionStage {
  if (!isMoney(invested)) throw new RangeError("累计投入必须为非负整数。");
  return (
    [...project.stages]
      .reverse()
      .find((stage) => stage.threshold <= invested) ?? project.stages[0]!
  );
}

export function readProjectFunding(state: ConstructionState, id: string) {
  if (!validState(state)) throw new RangeError("沙盘资金状态无效。");
  const project = projectFor(id);
  if (!project) throw new RangeError("找不到这个建设项目。");
  const invested = state.invested[project.id];
  const stage = selectConstructionStage(project, invested);
  const stageIndex = project.stages.indexOf(stage);
  const nextStage = project.stages[stageIndex + 1] ?? null;
  const maximum = project.stages.at(-1)!.threshold;
  return {
    project,
    invested,
    stage,
    stageIndex,
    nextStage,
    remainingToNext: nextStage ? nextStage.threshold - invested : 0,
    remainingToMax: maximum - invested,
    progress: Math.floor((invested / maximum) * 100),
    complete: nextStage === null,
  };
}

export function readConstructionTotals(state: ConstructionState) {
  if (!validState(state)) throw new RangeError("沙盘资金状态无效。");
  const invested = projectIds.reduce((sum, id) => sum + state.invested[id], 0);
  return {
    available: state.personal + state.organization,
    invested,
    personalSpent: state.personalSpent,
    total: state.personal + state.organization + invested + state.personalSpent,
  };
}
