import generated from "../generated/narrative.json";
import type { Act, NarrativeData } from "../types/narrative";

export const archive: NarrativeData = generated as NarrativeData;
export const chapters: Act[] = [
  ...archive.acts,
  {
    id: "E",
    label: "尾声",
    title: "最后的幸存者",
    titleEn: "The Last Survivor",
    years: "1972及以后",
    synopsis:
      "组织结束之后，Robert完成告别，Simone以不同法律处境与社会身份继续生活。",
  },
];
export const typeNames = { main: "主线", branch: "终章分支", epilogue: "尾声" };
export const chapterSlug = (id: string) =>
  id === "P"
    ? "prologue"
    : id === "E"
      ? "epilogue"
      : `act-${["I", "II", "III", "IV", "V", "VI", "VII"].indexOf(id) + 1}`;
export const chapterPath = (id: string) => `/chapters/${chapterSlug(id)}`;
export const chapterNumber = (id: string) => (id === "P" ? "0" : id);
export const chapterBySlug = (slug: string) =>
  chapters.find((a) => chapterSlug(a.id) === slug);
export const missionById = (id: string) =>
  archive.missions.find((m) => m.id === id);
export const characterById = (id: string) =>
  archive.characters.find((c) => c.id === id);
export const historyById = (id: string) =>
  archive.histories.find((h) => h.id === id);
export const storylineBySlug = (slug: string) =>
  archive.storylines.find((l) => l.slug === slug);
export const finalRouteById = (id: string) =>
  archive.routes.find((r) => r.id.toLowerCase() === id.toLowerCase());
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const normalize = (value: string) =>
  value
    .toLocaleLowerCase()
    .replace(/[\u2019\u2018']/g, "")
    .replace(/oconner/g, "oconnor");
