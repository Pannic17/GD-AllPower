import source from "../../content/party-dynamics.json";
import { archive } from "./archive";
export type TrendKey = "community" | "organization" | "crime";
export type TrendMilestone = Omit<
  (typeof source.milestones)[number],
  "values"
> & { values: Record<TrendKey, number | null> };
export const partyDynamics = source as Omit<typeof source, "milestones"> & {
  milestones: TrendMilestone[];
};
export const trendX = (position: number) => 16 + position * 9.68;
export const trendY = (value: number) => 516 - value * 5;
export function trendPath(key: TrendKey) {
  const segments: { x: number; y: number; abrupt: boolean }[][] = [];
  let segment: (typeof segments)[number] = [];
  for (const point of partyDynamics.milestones) {
    const value = point.values[key];
    if (value === null) {
      if (segment.length) segments.push(segment);
      segment = [];
    } else
      segment.push({
        x: trendX(point.position),
        y: trendY(value),
        abrupt: point.id === "blackwood-after",
      });
  }
  if (segment.length) segments.push(segment);
  const pair = (x: number, y: number) => `${x.toFixed(2)},${y.toFixed(2)}`;
  return segments
    .map((points) => {
      const first = points[0]!;
      if (points.length === 1) return `M${pair(first.x, first.y)}`;
      const widths = points.slice(1).map((point, i) => point.x - points[i]!.x);
      const slopes = points
        .slice(1)
        .map((point, i) => (point.y - points[i]!.y) / widths[i]!);
      // Monotone Hermite tangents preserve local peaks and prevent overshoot.
      const tangents = points.map((_, i) => {
        if (i === 0) return 0;
        if (i === points.length - 1) return slopes.at(-1)!;
        const left = slopes[i - 1]!,
          right = slopes[i]!;
        if (left * right <= 0) return 0;
        const before = widths[i - 1]!,
          after = widths[i]!;
        const a = 2 * after + before,
          b = after + 2 * before;
        return (a + b) / (a / left + b / right);
      });
      return (
        `M${pair(first.x, first.y)} ` +
        points
          .slice(1)
          .map((point, i) => {
            const previous = points[i]!,
              width = widths[i]! / 3;
            if (point.abrupt) return `L${pair(point.x, point.y)}`;
            return `C${pair(previous.x + width, previous.y + tangents[i]! * width)} ${pair(point.x - width, point.y - tangents[i + 1]! * width)} ${pair(point.x, point.y)}`;
          })
          .join(" ")
      );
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
