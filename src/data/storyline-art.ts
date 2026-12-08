import source from "../../content/storyline-art.json";
import type { StorylineArtData } from "../types/storyline-art";

export const storylineArt = source as StorylineArtData;
export const storylineArtFor = (id: string) =>
  storylineArt.lines.find((group) => group.storylineId === id)!;
export const storylineConceptGallery = storylineArt.lines.flatMap(
  (group) => group.artworks,
);
