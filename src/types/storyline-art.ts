import type { ConceptArt } from "./city";

export interface StorylineArtwork extends ConceptArt {
  stageId: string;
  missionIds: string[];
  summary: string;
}

export interface StorylineArtGroup {
  storylineId: string;
  slug: string;
  title: string;
  artworks: StorylineArtwork[];
}

export interface StorylineArtData {
  version: string;
  note: string;
  lines: StorylineArtGroup[];
}
