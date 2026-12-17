import type { ConceptArt } from "./city";

export type MissionType = "main" | "branch" | "epilogue";
export interface Mission {
  id: string;
  title: string;
  titleEn: string;
  summary: string;
  historicalNote: string;
  type: MissionType;
  actId: string;
  years: string;
  characterIds: string[];
  historyIds: string[];
  fiction: string;
  routeId?: string;
  category?: string;
  storylineIds: string[];
  illustration: ConceptArt;
  story: string[];
  dialogue: { speaker: string; text: string }[];
  aftermath: string;
}
export interface Act {
  id: string;
  label: string;
  title: string;
  titleEn: string;
  years: string;
  start?: number;
  end?: number;
  synopsis: string;
}
export interface Character {
  id: string;
  name: string;
  prototype: string;
  role: string;
  description: string;
  faction: string;
  fiction: string;
  missionIds: string[];
}
export interface HistoricalEvent {
  id: string;
  title: string;
  date: string;
  place: string;
  topic: string;
  facts: string;
  alias?: string;
  actualYears: string;
  missionIds: string[];
  adaptation: string;
  note: string;
  sourceIds: string[];
}
export interface FinalRoute {
  id: string;
  title: string;
  titleEn: string;
  peak: string;
  antagonists: string[];
  summary: string;
  missionIds: string[];
}
export interface Storyline {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  characterIds: string[];
  opening: string;
  ending: string;
  routeIds: string[];
  stages: {
    id: string;
    title: string;
    years: string;
    summary: string;
    missionIds: string[];
    kind: string;
  }[];
}
export interface NarrativeData {
  version: string;
  updatedAt: string;
  title: string;
  subtitle: string;
  fixedRules: string[];
  unresolved: string[];
  acts: Act[];
  missions: Mission[];
  characters: Character[];
  histories: HistoricalEvent[];
  routes: FinalRoute[];
  storylines: Storyline[];
  relationships: {
    id: string;
    from: string;
    to: string;
    label: string;
    type: string;
    note: string;
  }[];
  leadership: {
    leader: string;
    years: string;
    missions: string;
    note: string;
  }[];
  sources: { id: string; title: string; url: string; note: string }[];
  closures: string[][];
  ownership: string[][];
}
