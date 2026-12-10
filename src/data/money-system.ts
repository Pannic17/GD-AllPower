export interface MoneyDemoState {
  personal: number;
  organization: number;
}

export interface MoneyActionResult {
  state: MoneyDemoState;
  ok: boolean;
  message: string;
}

// Website teaching values only; these are not mission thresholds or saved-game balances.
export const MONEY_DEMO = {
  income: 200,
  target: 600,
  initial: { personal: 1200, organization: 0 },
} as const;

const validBalance = (value: number) =>
  Number.isSafeInteger(value) && value >= 0;
const validState = (state: MoneyDemoState) =>
  validBalance(state.personal) && validBalance(state.organization);
const validAmount = (amount: number) =>
  Number.isSafeInteger(amount) && amount > 0;
const reject = (state: MoneyDemoState, message: string): MoneyActionResult => ({
  state,
  ok: false,
  message,
});

export function createMoneyDemoState(): MoneyDemoState {
  return { ...MONEY_DEMO.initial };
}

export function earnPersonalIncome(
  state: MoneyDemoState,
  amount: number,
): MoneyActionResult {
  if (!validState(state)) return reject(state, "资金状态无效，请重置示例。");
  if (!validAmount(amount)) return reject(state, "示例收入必须为正整数金额。");
  const personal = state.personal + amount;
  if (!validBalance(personal))
    return reject(state, "金额超出示例可处理的范围。");
  return {
    state: { ...state, personal },
    ok: true,
    message: "这笔收入已进入个人资金，组织资金保持不变。",
  };
}

export function transferToOrganization(
  state: MoneyDemoState,
  amount: number,
): MoneyActionResult {
  if (!validState(state)) return reject(state, "资金状态无效，请重置示例。");
  if (!validAmount(amount)) return reject(state, "请输入大于0的整数转入金额。");
  if (amount > state.personal)
    return reject(state, "个人资金不足，不能转入超过当前余额的金额。");
  const organization = state.organization + amount;
  if (!validBalance(organization))
    return reject(state, "金额超出示例可处理的范围。");
  return {
    state: { personal: state.personal - amount, organization },
    ok: true,
    message: "已将所选金额从个人资金转入组织资金，总额保持不变。",
  };
}

export function readStoryFunding(state: MoneyDemoState, target: number) {
  if (!validState(state)) throw new RangeError("资金状态无效。");
  if (!validBalance(target)) throw new RangeError("筹资目标必须为非负整数。");
  const available = state.organization;
  return {
    target,
    available,
    shortfall: Math.max(0, target - available),
    ready: available >= target,
  };
}
