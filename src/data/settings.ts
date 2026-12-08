import type { ConceptArt } from "../types/city";
import { city } from "./city";
import { partyArt } from "./parties";
import { simoneArt } from "./simone";
import { factionAtlas, factionArt } from "./factions";
export interface SettingGuide {
  title: string;
  label: string;
  art?: ConceptArt;
  portraitId?: string;
  links: { label: string; to: string }[];
  missionIds: string[];
}
const institutionArt = (id: string) =>
  factionArt(
    factionAtlas.entries.find((e) => e.id === id)!,
    "interior",
  );
export const settingGuides: SettingGuide[] = [
  {
    title: "故事发生在哪里",
    label: "THE WORLD",
    art: city.art,
    links: [
      { label: "新迦太基与哥伦比亚州", to: "/city" },
      { label: "城市地图", to: "/map" },
    ],
    missionIds: ["M01"],
  },
  {
    title: "Simone是谁",
    label: "THE PROTAGONIST",
    art: simoneArt("street"),
    links: [
      { label: "Simone的人物档案", to: "/characters/simone-carter" },
      { label: "革命故事线", to: "/storylines/revolution" },
    ],
    missionIds: ["E08"],
  },
  {
    title: "Robert留下与离开的时刻",
    label: "STAYING & LEAVING",
    portraitId: "C02",
    links: [
      { label: "Robert的人物档案", to: "/characters/robert-shaw" },
      { label: "司法与责任故事线", to: "/storylines/justice" },
    ],
    missionIds: ["M48", "M57", "E01"],
  },
  {
    title: "后期事件的固定顺序",
    label: "THE SEQUENCE",
    art: partyArt("founding-hall"),
    links: [
      { label: "逐幕阅读", to: "/chapters" },
      { label: "领导权更迭", to: "/parties#leadership" },
    ],
    missionIds: ["M43", "M45", "M48", "M55", "M57"],
  },
  {
    title: "组织的终点与留下的生活",
    label: "WHAT REMAINS",
    art: partyArt("after-the-party"),
    links: [
      { label: "党派介绍", to: "/parties" },
      { label: "终章与尾声", to: "/endings" },
    ],
    missionIds: ["M34", "M55", "M60"],
  },
  {
    title: "盟友与研究者的独立性",
    label: "INDEPENDENT VOICES",
    art: institutionArt("medicine"),
    links: [
      { label: "Audrey的人物档案", to: "/characters/audrey-dawson" },
      { label: "Vivian的人物档案", to: "/characters/vivian-carter" },
      { label: "医学故事线", to: "/storylines/medicine" },
    ],
    missionIds: ["M42", "M51"],
  },
  {
    title: "信任与背叛的时间线",
    label: "TRUST & BETRAYAL",
    portraitId: "C06",
    links: [
      { label: "O'Connor的人物档案", to: "/characters/william-oconnor" },
      { label: "背叛故事线", to: "/storylines/betrayal" },
    ],
    missionIds: ["M03", "M34", "M52", "M53"],
  },
  {
    title: "一条主线，五种革命高点",
    label: "THE BRANCHES",
    art: city.districts.find((d) => d.slug === "blackwood")!.art,
    links: [
      { label: "第七幕分支图", to: "/chapters/act-7" },
      { label: "五条路线与尾声", to: "/endings" },
    ],
    missionIds: ["M59", "M60", "E01", "E08"],
  },
  {
    title: "历史参照与虚构的边界",
    label: "HISTORY & FICTION",
    art: institutionArt("federal"),
    links: [
      { label: "历史映射与真实人物", to: "/history" },
      { label: "其他势力", to: "/factions" },
    ],
    missionIds: [],
  },
  {
    title: "以历史为基础的戏剧改编",
    label: "GROUNDED IN HISTORY",
    art: partyArt("people-assembly"),
    links: [
      { label: "历史映射与真实人物", to: "/history" },
      { label: "势力的历史与游戏联系", to: "/factions" },
      { label: "逐幕剧情", to: "/chapters" },
    ],
    missionIds: [],
  },
];
export const closurePeople = [
  "C33",
  "C34",
  "C35",
  "C40",
  "C37",
  "C31",
  "C06",
  "C29",
  "C30",
  "C32",
  "C36",
  "C56",
  "C57",
  "C58",
];
