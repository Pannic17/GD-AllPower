import type { ConceptArt } from "./city";
export interface FactionEntry {
  parentId?: string;
  // Archived subordinate records support references, search and legacy links.
  institutions?: FactionEntry[];
  id: string;
  name: string;
  english: string;
  category: string;
  color: { name: string; hex: string };
  artworks: (ConceptArt & { key: "exterior" | "interior" })[];
  politicalNetwork?: {
    title: string;
    intro: string;
    paragraphs: string[];
    artworks: ConceptArt[];
  };
  scene: { title: string; text: string };
  tagline: string;
  summary: string;
  overview: string[];
  structure: {
    title: string;
    text: string;
    characterIds: string[];
    anchorIds?: string[];
  }[];
  goals: string[];
  resources: string[];
  limits: string[];
  phases: {
    years: string;
    title: string;
    text: string;
    missionIds: string[];
  }[];
  characterIds: string[];
  missionIds: string[];
  routeIds: string[];
  connections: { targetId: string; label: string; text: string }[];
  boundary: string;
  history: {
    intro: string;
    sections: {
      title: string;
      years: string;
      realWorld: string;
      adaptation: string;
      missionIds: string[];
      characterIds: string[];
      historicalPersonIds: string[];
      sourceIds: string[];
    }[];
    sources: { id: string; title: string; url: string }[];
  };
}
export interface FactionsData {
  version: string;
  note: string;
  visualNote: string;
  categories: { id: string; title: string }[];
  entries: FactionEntry[];
}
