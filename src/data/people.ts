import source from "../../content/people.json";
import historicalSource from "../../content/historical-people.json";
import { archive } from "./archive";
import type { PeopleData, HistoricalPeopleData } from "../types/people";
import type { Mission } from "../types/narrative";
export const peopleData = source as PeopleData;
export const historicalData = historicalSource as HistoricalPeopleData;
export const directoryGroupFor = (id: string) =>
  peopleData.directoryGroups.find(
    (group) => group.id === id || group.factionIds.includes(id),
  );
export const profileById = (id: string) =>
  peopleData.characters.find((p) => p.id === id);
export const profileBySlug = (slug: string) =>
  peopleData.characters.find((p) => p.slug === slug);
export const characterPath = (id: string) =>
  id === "C05" ? "/protagonist" : `/characters/${profileById(id)?.slug || id}`;
export const characterRelationsPath = (id: string) => ({
  path: characterPath(id),
  hash: "#relationships",
});
export const historicalById = (id: string) =>
  historicalData.people.find((p) => p.id === id);
export const relationshipTypes: Record<string, string> = {
  kinship: "亲属",
  friendship: "友谊",
  political: "政治合作与路线",
  conflict: "冲突与对抗",
  betrayal: "信任与背叛",
  command: "指挥与联络",
};
export const relationsFor = (id: string) => {
  const order = profileById(id)?.relationshipOrder || [];
  const rank = (relationId: string) => {
    const index = order.indexOf(relationId);
    return index < 0 ? order.length : index;
  };
  return archive.relationships
    .filter((r) => r.from === id || r.to === id)
    .sort((a, b) => rank(a.id) - rank(b.id));
};
export function peopleForMission(mission: Mission) {
  const characters = mission.characterIds.flatMap((id) =>
    (profileById(id)?.historicalIds || []).map((historicalId) => ({
      historicalId,
      id,
    })),
  );
  const events = mission.historyIds.flatMap((id) =>
    (historicalData.eventPeople[id] || []).map((historicalId) => ({
      historicalId,
      id,
    })),
  );
  const ids = [
    ...new Set([...characters, ...events].map((x) => x.historicalId)),
  ];
  return ids.map((id) => ({
    person: historicalById(id)!,
    characterIds: characters
      .filter((x) => x.historicalId === id)
      .map((x) => x.id),
    historyIds: events.filter((x) => x.historicalId === id).map((x) => x.id),
  }));
}
