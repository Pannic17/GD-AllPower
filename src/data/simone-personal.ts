import source from "../../content/simone-connections.json";

export type SimonePersonalRelationType =
  "kinship" | "friendship" | "betrayal" | "political";

export interface SimonePersonalConnection {
  characterId: string;
  type: SimonePersonalRelationType;
  label: string;
  headline: string;
  text: string;
  sources: string[];
}

export const simonePersonalConnections =
  source.connections as SimonePersonalConnection[];

export const simonePersonalRelationLabels: Record<
  SimonePersonalRelationType,
  string
> = {
  kinship: "家人",
  friendship: "老朋友",
  betrayal: "信任与背叛",
  political: "革命同行",
};
