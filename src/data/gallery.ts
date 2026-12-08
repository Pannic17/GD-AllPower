import { conceptGallery as cityGallery } from "./city";
import { party } from "./parties";
import { simone } from "./simone";
import factionArt from "../generated/faction-art.json";
import { chapterConceptGallery } from "./chapter-art";
import { storylineConceptGallery } from "./storyline-art";
export const conceptGallery = [
  ...cityGallery,
  ...party.artworks,
  ...simone.artworks,
  ...factionArt,
  ...chapterConceptGallery,
  ...storylineConceptGallery,
];
