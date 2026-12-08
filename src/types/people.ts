export interface CharacterProfile {
  id: string;
  slug: string;
  factionId: string;
  featured: boolean;
  tagline: string;
  tags: string[];
  background: string[];
  motivation: string;
  conflict: string;
  historicalIds: string[];
  relationshipOrder?: string[];
  portrait: { src: string; alt: string; caption: string };
}
export interface PeopleData {
  version: string;
  note: string;
  factions: {
    id: string;
    title: string;
    english: string;
    description: string;
  }[];
  directoryGroups: {
    id: string;
    title: string;
    english: string;
    description: string;
    factionIds: string[];
  }[];
  characters: CharacterProfile[];
}
export interface HistoricalPerson {
  id: string;
  name: string;
  nameZh: string;
  summary: string;
  boundary: string;
  sources: { title: string; url: string }[];
}
export interface HistoricalPeopleData {
  people: HistoricalPerson[];
  eventPeople: Record<string, string[]>;
  eventLinks?: Record<string, { title: string; url: string }[]>;
}
