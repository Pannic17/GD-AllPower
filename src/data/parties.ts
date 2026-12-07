import source from "../../content/parties.json";
export const party = source;
export function partyArt(key: string) {
  const art = party.artworks.find((a) => a.key === key);
  if (!art) throw new Error("Unknown party artwork: " + key);
  return art;
}
