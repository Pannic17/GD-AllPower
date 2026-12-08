import source from "../../content/parties.json";
import { archive, characterById } from "./archive";
export const party = source;
export function partyArt(key: string) {
  const art = party.artworks.find((a) => a.key === key);
  if (!art) throw new Error("Unknown party artwork: " + key);
  return art;
}

export const partyOwnership = party.ownershipCharacterIds.map((id) => {
  const character = characterById(id);
  const record = archive.ownership.find((row) => row[0] === character?.name);
  if (!character?.role || !record?.[1] || !record?.[2])
    throw new Error(`Incomplete party ownership record: ${id}`);
  return { character, missions: record[1], climax: record[2] };
});
