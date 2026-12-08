export type PlaceEvidence = "explicit" | "thematic";
export interface ConceptArt {
  id: string;
  src: string;
  title: string;
  alt: string;
  caption: string;
  year: string;
}
export interface PlaceMission {
  missionId: string;
  kind: PlaceEvidence;
  note: string;
}
export interface CityEra {
  id: string;
  title: string;
  years: string;
  summary: string;
}
export interface District {
  art: ConceptArt;
  accent: string;
  id: string;
  slug: string;
  name: string;
  english: string;
  naming: "existing" | "planning";
  tagline: string;
  summary: string;
  atmosphere: string;
  dailyLife: string;
  conflict: string;
  arc: string;
  characterIds: string[];
  storylineIds: string[];
  missionLinks: PlaceMission[];
  polygon: string;
  label: [number, number];
  eras: Record<
    string,
    {
      condition: "ordinary" | "building" | "pressure" | "damaged" | "legacy";
      title: string;
      text: string;
    }
  >;
}
export interface Landmark {
  id: string;
  districtId: string;
  name: string;
  kind: "community" | "institution" | "everyday";
  x: number;
  y: number;
  summary: string;
  missionIds: string[];
}
export interface CivicFlag {
  id: string;
  kind: string;
  name: string;
  english: string;
  subtitle: string;
  ratio: string;
  src: string;
  png: string;
  alt: string;
  description: string;
  meanings: { title: string; text: string }[];
  palette: { name: string; hex: string }[];
  usage: string;
  references: { label: string; url: string; note: string }[];
}
export interface CityData {
  symbols: { title: string; intro: string; note: string; flags: CivicFlag[] };
  art: ConceptArt;
  name: string;
  english: string;
  subtitle: string;
  boundary: string;
  introduction: string[];
  foundations: { title: string; text: string }[];
  eras: CityEra[];
  districts: District[];
  landmarks: Landmark[];
  mapGuide: { title: string; text: string }[];
}
