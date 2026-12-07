import source from "../../content/simone.json";
export const simone = source;
export function simoneArt(key: string) {
  const art = simone.artworks.find((a) => a.key === key);
  if (!art) throw new Error("Unknown Simone art: " + key);
  return art;
}
