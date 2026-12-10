import source from "../../content/core-action-levels.json";

type ActionLevel = (typeof source.systems)[number]["levels"][number] & {
  monitoringImpact?: string;
  reputationImpact?: string;
};
type ActionScenario = (typeof source.scenarios)[number] & {
  missionId?: string;
  stageLabel?: string;
};
export interface LevelChangeGuideData {
  increase: { title: string; description: string; source: string }[];
  decrease: { title: string; description: string; source: string }[];
  timing: string;
  boundary: string;
}
type ActionSystem = Omit<
  (typeof source.systems)[number],
  "levels" | "changeGuide"
> & {
  levels: ActionLevel[];
  changeGuide?: LevelChangeGuideData;
};
export const coreActionLevels = {
  ...source,
  scenarios: source.scenarios.map((scenario): ActionScenario => scenario),
  systems: source.systems.map((system): ActionSystem => ({
    ...system,
    levels: system.levels.map((level): ActionLevel => level),
  })),
};
export type CoreMetricId = "wanted" | "surveillance" | "reputation";
export interface ActionDemoState {
  wanted: number;
  surveillance: number;
  reputation: number;
}
const bounded = (value: number, min = 0) =>
  Number.isFinite(value) ? Math.max(min, Math.min(5, Math.round(value))) : min;

export function createActionDemoState(): ActionDemoState {
  return {
    wanted: 0,
    surveillance: 1,
    reputation: 1,
  };
}
export function currentActionLevel(state: ActionDemoState, id: CoreMetricId) {
  return bounded(state[id], id === "wanted" ? 0 : 1);
}
export function setActionLevel(
  state: ActionDemoState,
  id: CoreMetricId,
  value: number,
): ActionDemoState {
  const next = bounded(value, id === "wanted" ? 0 : 1);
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
    reputation: bounded(scenario.values.reputation, 1),
  };
}
export function stopImmediatePursuit(state: ActionDemoState): ActionDemoState {
  return { ...state, wanted: 0 };
}
