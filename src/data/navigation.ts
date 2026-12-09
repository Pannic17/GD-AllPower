export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  additionalPaths?: string[];
}
export interface NavigationGroup {
  id: string;
  label: string;
  disabled?: boolean;
  items: NavigationItem[];
}
export const navigationGroups: NavigationGroup[] = [
  {
    id: "A",
    label: "游戏设定",
    items: [
      { id: "A1", label: "城市介绍", path: "/city" },
      { id: "A2", label: "地区介绍", path: "/districts" },
      { id: "A3", label: "城市地图", path: "/map" },
      { id: "A4", label: "基础设定", path: "/overview" },
    ],
  },
  {
    id: "B",
    label: "人物档案",
    items: [
      { id: "B1", label: "主角介绍", path: "/protagonist" },
      { id: "B2", label: "角色档案", path: "/characters" },
    ],
  },
  {
    id: "C",
    label: "势力介绍",
    items: [
      { id: "C1", label: "党派介绍", path: "/parties" },
      { id: "C2", label: "其他势力", path: "/factions" },
      { id: "C3", label: "彩虹联盟", path: "/rainbow-coalition" },
    ],
  },
  {
    id: "D",
    label: "剧情介绍",
    items: [
      { id: "D1", label: "逐幕剧情", path: "/chapters" },
      { id: "D2", label: "不同故事线", path: "/storylines" },
      {
        id: "D3",
        label: "终章与结尾",
        path: "/endings",
        additionalPaths: ["/routes"],
      },
      { id: "D4", label: "任务档案", path: "/missions" },
    ],
  },
  {
    id: "E",
    label: "资料参考",
    items: [
      { id: "E1", label: "历史映射", path: "/history" },
      {
        id: "E2",
        label: "剧情文档",
        path: "/document",
        additionalPaths: ["/story"],
      },
    ],
  },
  {
    id: "F",
    label: "玩法介绍",
    items: [
      { id: "F1", label: "资源与行动机制", path: "/gameplay/resources" },
      { id: "F2", label: "社区建设", path: "/gameplay/community" },
    ],
  },
];
export const navigationItemActive = (item: NavigationItem, path: string) =>
  [item.path, ...(item.additionalPaths || [])].some(
    (prefix) => path === prefix || path.startsWith(prefix + "/"),
  );
export const navigationForPath = (path: string) =>
  navigationGroups
    .filter((group) => !group.disabled)
    .flatMap((group) => group.items)
    .find((item) => navigationItemActive(item, path));
