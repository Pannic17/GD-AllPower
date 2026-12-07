import source from "../../content/factions.json";
import type { FactionEntry, FactionsData } from "../types/factions";
import { characterById, missionById, normalize } from "./archive";
export const factionAtlas = source as FactionsData;
export const factionAnchor = (id: string) => "#faction-" + id;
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
