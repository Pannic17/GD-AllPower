import source from "../../content/party-dynamics.json";
import { archive } from "./archive";
export const partyDynamics = source;
export type TrendKey = keyof (typeof source.milestones)[number]["values"];
export type TrendMilestone = (typeof source.milestones)[number];
export const chartModes: { id: string; label: string; keys: TrendKey[] }[] = [
  {
    id: "community",
    label: "社区与政治压力",
    keys: ["community", "autonomy", "pressure"],
  },
  {
    id: "organization",
    label: "组织兴衰与党内张力",
    keys: ["organization", "strain"],
  },
];
export function trendPath(key: TrendKey) {
  let previous = false;
  return partyDynamics.milestones
    .map((point, index) => {
      const value = point.values[key];
      if (value === null) {
        previous = false;
        return "";
      }
      const x = 16 + (index / (partyDynamics.milestones.length - 1)) * 968;
      const y = 288 - value * 2.7;
      const part = `${previous ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
      previous = true;
      return part;
    })
    .join(" ");
}
export function trendLevel(value: number | null, key?: TrendKey) {
  if (value === null) return "不适用";
  if (value === 0 && key === "organization") return "统一组织不存在";
  return value < 30 ? "低" : value < 60 ? "中" : value < 80 ? "较高" : "高";
}
export const collapseRoutes = partyDynamics.routes.map((entry) => {
  const route = archive.routes.find((route) => route.id === entry.id);
  if (!route) throw new Error(`Unknown interactive party route: ${entry.id}`);
  return { ...entry, route };
});
