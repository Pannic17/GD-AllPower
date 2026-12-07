import { conceptGallery as cityGallery } from "./city";
import { party } from "./parties";
import { simone } from "./simone";
export const conceptGallery = [
  ...cityGallery,
  ...party.artworks,
  ...simone.artworks,
];
