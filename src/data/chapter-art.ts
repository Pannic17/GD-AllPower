import source from "../../content/chapter-art.json";
import type { ChapterArtData } from "../types/chapter-art";
export const chapterArt = source as ChapterArtData;
export const chapterArtFor = (chapterId: string) =>
  chapterArt.chapters.find((group) => group.chapterId === chapterId)!;
export const chapterConceptGallery = chapterArt.chapters.flatMap(
  (group) => group.artworks,
);
