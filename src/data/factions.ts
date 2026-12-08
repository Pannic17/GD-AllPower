import source from "../../content/factions.json";
import type { FactionEntry, FactionsData } from "../types/factions";
import { characterById, missionById, normalize } from "./archive";
export const factionAtlas = source as FactionsData;
export const allFactionEntries: FactionEntry[] = factionAtlas.entries.flatMap(
  (entry) => [entry, ...(entry.institutions || [])],
);
export const factionById = (id: string) =>
  allFactionEntries.find((entry) => entry.id === id);
export const topFactionById = (id: string) =>
  factionAtlas.entries.find((entry) => entry.id === id);
export const factionPageEntry = (id: string) =>
  factionAtlas.entries.find(
    (entry) =>
      entry.id === id ||
      entry.institutions?.some((institution) => institution.id === id),
  );
export const factionAnchor = (id: string) => "#faction-" + id;
export function factionPath(id: string) {
  const page = factionPageEntry(id);
  return page
    ? `/factions/${page.id}${page.id === id ? "" : factionAnchor(id)}`
    : "/factions";
}
export const factionArt = (entry: FactionEntry, key = "exterior") =>
  entry.artworks.find((art) => art.key === key)!;
export function filterFactions(query: string, category: string) {
  const needle = normalize(query.trim());
  return factionAtlas.entries.filter(
    (entry) =>
      (!category || entry.category === category) &&
      normalize(
        [
          JSON.stringify(entry),
          ...entry.characterIds.map((id) => characterById(id)?.name),
          ...entry.missionIds.map((id) => missionById(id)?.title),
        ].join(" "),
      ).includes(needle),
  );
}
