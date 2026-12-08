import type { ConceptArt } from "./city";
export interface ChapterArtwork extends ConceptArt {
  missionIds: string[];
  routeId?: string;
}
export interface ChapterArtGroup {
  chapterId: string;
  slug: string;
  title: string;
  artworks: ChapterArtwork[];
}
export interface ChapterArtData {
  version: string;
  note: string;
  chapters: ChapterArtGroup[];
}
