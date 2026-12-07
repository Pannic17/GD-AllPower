import raw from "../../content/city.json";
import type { CityData, District } from "../types/city";
import { normalize } from "./archive";

// The content generator validates IDs, coordinate shapes and enum values before build.
export const city = raw as unknown as CityData;
export const conceptGallery = [city.art, ...city.districts.map((d) => d.art)];
export const districtBySlug = (slug: string) =>
  city.districts.find((d) => d.slug === slug);
export const districtById = (id: string) =>
  city.districts.find((d) => d.id === id);
export const landmarksFor = (id: string) =>
  city.landmarks.filter((p) => p.districtId === id);
export const districtsForMission = (id: string) =>
  city.districts.filter((d) =>
    d.missionLinks.some((link) => link.missionId === id),
  );
export const conditionNames = {
  ordinary: "日常",
  building: "建设",
  pressure: "承压",
  damaged: "毁坏",
  legacy: "遗产",
};
export const landmarkKinds = {
  community: "社区与互助",
  institution: "公共机构与权力",
  everyday: "工作与日常",
};
export function filterDistricts(query: string): District[] {
  const needle = normalize(query.trim());
  return city.districts.filter((d) =>
    normalize(
      [
        d.name,
        d.english,
        d.summary,
        d.tagline,
        ...landmarksFor(d.id).map((p) => p.name),
      ].join(" "),
    ).includes(needle),
  );
}
