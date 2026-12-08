import source from "../../content/black-panther-history.json";
export const historyGuide = source;
export function historySource(id: string) {
  const item = historyGuide.sources.find((source) => source.id === id);
  if (!item) throw new Error(`Unknown party history source: ${id}`);
  return item;
}
export const historySourceNumber = (id: string) =>
  historyGuide.sources.findIndex((source) => source.id === id) + 1;
