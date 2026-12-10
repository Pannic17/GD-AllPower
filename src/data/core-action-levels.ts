import source from "../../content/core-action-levels.json";

type ActionLevel = (typeof source.systems)[number]["levels"][number] & {
  monitoringImpact?: string;
  reputationImpact?: string;
};
type ActionScenario = (typeof source.scenarios)[number] & {
  missionId?: string;
  stageLabel?: string;
};
export const coreActionLevels = {
  ...source,
  scenarios: source.scenarios.map((scenario): ActionScenario => scenario),
  systems: source.systems.map((system) => ({
    ...system,
    levels: system.levels.map((level): ActionLevel => level),
  })),
};
export type CoreMetricId = "wanted" | "surveillance" | "reputation";
export const REPUTATION_AUDIENCE_IDS = [
  "community",
  "alliance-education",
  "government-business",
  "fbi-police",
] as const;
export type ReputationAudienceId = (typeof REPUTATION_AUDIENCE_IDS)[number];
export interface ActionDemoState {
  wanted: number;
  surveillance: number;
  reputations: Record<ReputationAudienceId, number>;
}
const bounded = (value: number, min = 0) =>
  Number.isFinite(value) ? Math.max(min, Math.min(5, Math.round(value))) : min;

export function createActionDemoState(): ActionDemoState {
  return {
    wanted: 0,
    surveillance: 1,
    reputations: {
      community: 1,
      "alliance-education": 1,
      "government-business": 1,
      "fbi-police": 1,
    },
  };
}
export function currentActionLevel(
  state: ActionDemoState,
  id: CoreMetricId,
  audience: ReputationAudienceId = "community",
) {
  return id === "reputation"
    ? bounded(state.reputations[audience] ?? 1, 1)
    : bounded(state[id], id === "wanted" ? 0 : 1);
}
export function setActionLevel(
  state: ActionDemoState,
  id: CoreMetricId,
  value: number,
  audience: ReputationAudienceId = "community",
): ActionDemoState {
  const next = bounded(value, id === "wanted" ? 0 : 1);
  if (id === "reputation")
    return {
      ...state,
      reputations: { ...state.reputations, [audience]: next },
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
    surveillance: bounded(scenario.values.surveillance, 1),
    reputations: { ...scenario.values.reputations },
  };
}
export function stopImmediatePursuit(state: ActionDemoState): ActionDemoState {
  return { ...state, wanted: 0 };
}
