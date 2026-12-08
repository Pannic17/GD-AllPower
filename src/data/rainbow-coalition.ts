import source from "../../content/rainbow-coalition.json";
import artworks from "../../content/rainbow-art.json";
export const coalition = source;
export const coalitionArtworks = artworks;
export function coalitionArt(key: string) {
  const art = artworks.find((item) => item.key === key);
  if (!art) throw new Error(`Unknown coalition illustration: ${key}`);
  return art;
}
