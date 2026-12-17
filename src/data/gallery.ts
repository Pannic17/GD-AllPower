import { conceptGallery as cityGallery } from "./city";
import { archive } from "./archive";
import { party } from "./parties";
import { simone } from "./simone";
import factionArt from "../generated/faction-art.json";
import { chapterConceptGallery } from "./chapter-art";
import { storylineConceptGallery } from "./storyline-art";
import coalitionArt from "../../content/rainbow-art.json";
export const missionGallery = archive.missions.map((m) => m.illustration);
export const conceptGallery = [
  ...coalitionArt,
  ...cityGallery,
  ...party.artworks,
  ...simone.artworks,
  ...factionArt,
  ...chapterConceptGallery,
  ...storylineConceptGallery,
];
