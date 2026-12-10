import source from "../../content/core-action-levels.json";

type ActionLevel = (typeof source.systems)[number]["levels"][number] & {
  monitoringImpact?: string;
  reputationImpact?: string;
};
export const coreActionLevels = {
  ...source,
  systems: source.systems.map((system) => ({
    ...system,
    levels: system.levels.map((level): ActionLevel => level),
  })),
};
export type CoreMetricId = "wanted" | "surveillance" | "reputation";
export interface ActionDemoState {
  wanted: number;
  surveillance: number;
  reputations: Record<string, number>;
  district: string;
  group: string;
  subject: string;
}
const bounded = (value: number, min = 0) =>
  Number.isFinite(value) ? Math.max(min, Math.min(5, Math.round(value))) : min;
export const reputationKey = (
  state: Pick<ActionDemoState, "district" | "group" | "subject">,
) => `${state.district}:${state.group}:${state.subject}`;

export function createActionDemoState(): ActionDemoState {
  return {
    wanted: 0,
    surveillance: 1,
    reputations: {},
    district: source.contexts.districts[0]!.id,
    group: source.contexts.groups[0]!.id,
    subject: source.contexts.subjects[0]!.id,
  };
}
export function currentActionLevel(state: ActionDemoState, id: CoreMetricId) {
  return id === "reputation"
    ? bounded(state.reputations[reputationKey(state)] ?? 1, 1)
    : bounded(state[id], id === "wanted" ? 0 : 1);
}
export function setActionLevel(
  state: ActionDemoState,
  id: CoreMetricId,
  value: number,
): ActionDemoState {
  const next = bounded(value, id === "wanted" ? 0 : 1);
  if (id === "reputation")
    return {
      ...state,
      reputations: { ...state.reputations, [reputationKey(state)]: next },
    };
  return { ...state, [id]: next };
}
export function applyActionScenario(
  state: ActionDemoState,
  id: string,
): ActionDemoState {
  const scenario = source.scenarios.find((item) => item.id === id);
  if (!scenario) return state;
  return {
    ...state,
    surveillance: scenario.values.surveillance,
    reputations: {
      ...state.reputations,
      [reputationKey(state)]: scenario.values.reputation,
    },
  };
}
export function stopImmediatePursuit(state: ActionDemoState): ActionDemoState {
  return { ...state, wanted: 0 };
}
