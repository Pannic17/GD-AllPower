import {
  createRouter,
  createWebHashHistory,
  type RouterHistory,
  type RouteRecordRaw,
} from "vue-router";
import {
  chapterBySlug,
  storylineBySlug,
  finalRouteById,
} from "../data/archive";
import { characterById } from "../data/archive";
import {
  characterRelationsPath,
  profileById,
  profileBySlug,
} from "../data/people";
import { districtBySlug } from "../data/city";
import {
  factionPageEntry,
  factionPath,
  topFactionById,
} from "../data/factions";

const archiveCharacterName = (slug: string) =>
  characterById(profileBySlug(slug)?.id || "")?.name;

export const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/chapters" },
  {
    path: "/city",
    component: () => import("../views/CityView.vue"),
    meta: { title: "城市介绍" },
  },
  {
    path: "/districts",
    component: () => import("../views/DistrictsView.vue"),
    meta: { title: "地区介绍" },
  },
  {
    path: "/districts/:slug",
    component: () => import("../views/DistrictView.vue"),
    meta: { title: "地区档案" },
  },
  {
    path: "/map",
    component: () => import("../views/MapView.vue"),
    meta: { title: "城市地图" },
  },
  {
    path: "/parties",
    component: () => import("../views/PartiesView.vue"),
    meta: { title: "党派介绍" },
  },
  {
    path: "/factions",
    component: () => import("../views/FactionsView.vue"),
    meta: { title: "其他势力" },
  },
  {
    path: "/factions/:id",
    component: () => import("../views/FactionView.vue"),
    meta: { title: "势力档案" },
  },
  {
    path: "/rainbow-coalition",
    component: () => import("../views/RainbowCoalitionView.vue"),
    meta: { title: "彩虹联盟" },
  },
  {
    path: "/chapters",
    component: () => import("../views/ChaptersView.vue"),
    meta: { title: "逐幕剧情" },
  },
  {
    path: "/chapters/:slug",
    component: () => import("../views/ChapterView.vue"),
    meta: { title: "章节剧情" },
  },
  {
    path: "/storylines",
    component: () => import("../views/StorylinesView.vue"),
    meta: { title: "不同故事线" },
  },
  {
    path: "/storylines/:slug",
    component: () => import("../views/StorylineView.vue"),
    meta: { title: "故事线" },
  },
  {
    path: "/routes/:id",
    component: () => import("../views/RouteView.vue"),
    meta: { title: "终章路线" },
  },
  {
    path: "/missions",
    component: () => import("../views/MissionsView.vue"),
    meta: { title: "任务档案" },
  },
  {
    path: "/protagonist",
    component: () => import("../views/ProtagonistView.vue"),
    meta: { title: "主角介绍 · Simone Carter" },
  },
  {
    path: "/characters/eleanor-brooks",
    redirect: "/characters/evelyn-brooks",
  },
  {
    path: "/characters/simone-carter",
    redirect: (to) => ({
      path: "/protagonist",
      query: to.query,
      hash: to.hash,
    }),
  },
  {
    path: "/characters",
    component: () => import("../views/CharactersView.vue"),
    meta: { title: "角色档案" },
  },
  {
    path: "/characters/:slug",
    component: () => import("../views/CharacterView.vue"),
    meta: { title: "角色档案" },
  },
  {
    path: "/relationships",
    redirect: (to) => {
      const id = String(to.query.person || "C05");
      if (id === "all" || !profileById(id)) return "/characters";
      return {
        ...characterRelationsPath(id),
        query: {
          relationType: to.query.type,
          relationFaction: to.query.faction,
          relationQ: to.query.q,
        },
      };
    },
  },
  {
    path: "/history",
    component: () => import("../views/HistoryView.vue"),
    meta: { title: "历史映射" },
  },
  {
    path: "/overview",
    component: () => import("../views/OverviewView.vue"),
    meta: { title: "基础设定" },
  },
  {
    path: "/leadership",
    redirect: (to) => ({
      path: "/parties",
      query: to.query,
      hash: "#leadership",
    }),
  },
  {
    path: "/endings",
    component: () => import("../views/EndingsView.vue"),
    meta: { title: "终章与结尾" },
  },
  {
    path: "/document",
    component: () => import("../views/DocumentView.vue"),
    alias: "/story",
    meta: { title: "剧情文档" },
  },
  { path: "/gameplay", redirect: "/gameplay/resources" },
  {
    path: "/gameplay/resources",
    component: () => import("../views/ResourceGameplayView.vue"),
    meta: { title: "行动资源" },
  },
  {
    path: "/gameplay/community",
    component: () => import("../views/CommunityGameplayView.vue"),
    meta: { title: "社区建设" },
  },
  {
    path: "/license",
    component: () => import("../views/LicenseView.vue"),
    meta: { title: "版权与使用限制" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("../views/NotFoundView.vue"),
    meta: { title: "页面未找到" },
  },
];

export function createArchiveRouter(
  history: RouterHistory = createWebHashHistory(import.meta.env.BASE_URL),
) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved;
      if (
        to.path === from.path &&
        to.hash === from.hash &&
        to.fullPath !== from.fullPath
      )
        return false;
      if (to.hash) return { el: to.hash, top: 24 };
      if (to.path === from.path) return false;
      return { top: 0 };
    },
  });
  router.beforeEach((to) => {
    if (to.path === "/factions") {
      const prefix = to.hash.startsWith("#faction-")
        ? "#faction-"
        : to.hash.startsWith("#history-")
          ? "#history-"
          : "";
      const id = prefix ? to.hash.slice(prefix.length) : "";
      if (prefix && factionPageEntry(id)) {
        const target = router.resolve(factionPath(id));
        return {
          path: target.path,
          query: to.query,
          hash: prefix === "#history-" ? to.hash : target.hash,
        };
      }
    }
    if (to.path.startsWith("/factions/")) {
      const id = String(to.params.id);
      if (!topFactionById(id) && factionPageEntry(id)) {
        const target = router.resolve(factionPath(id));
        return {
          path: target.path,
          query: to.query,
          hash: to.hash || target.hash,
        };
      }
    }
    if (to.path === "/parties" && to.hash === "#companions")
      return {
        path: "/rainbow-coalition",
        query: to.query,
        hash: "#companions",
      };
    if (to.path === "/characters" && to.hash === "#protagonist")
      return { path: "/protagonist", query: to.query, hash: "#protagonist" };
    if (to.path === "/city" && to.hash === "#story-settings")
      return { path: "/overview", query: to.query, hash: "#story-settings" };
    const valid = to.path.startsWith("/factions/")
      ? topFactionById(String(to.params.id))
      : to.path.startsWith("/characters/")
        ? profileBySlug(String(to.params.slug))
        : to.path.startsWith("/districts/")
          ? districtBySlug(String(to.params.slug))
          : to.path.startsWith("/chapters/")
            ? chapterBySlug(String(to.params.slug))
            : to.path.startsWith("/storylines/")
              ? storylineBySlug(String(to.params.slug))
              : to.path.startsWith("/routes/")
                ? finalRouteById(String(to.params.id))
                : true;
    if (!valid)
      return {
        name: "not-found",
        params: { pathMatch: ["not-found"] },
        query: { from: to.fullPath },
      };
  });
  router.afterEach((to) => {
    const title = to.path.startsWith("/factions/")
      ? topFactionById(String(to.params.id))?.name
      : to.path.startsWith("/characters/")
        ? archiveCharacterName(String(to.params.slug))
        : to.path.startsWith("/districts/")
          ? districtBySlug(String(to.params.slug))?.name
          : to.path.startsWith("/chapters/")
            ? chapterBySlug(String(to.params.slug))?.title
            : to.path.startsWith("/storylines/")
              ? storylineBySlug(String(to.params.slug))?.title
              : to.path.startsWith("/routes/")
                ? finalRouteById(String(to.params.id))?.title
                : undefined;
    document.title = `${title || String(to.meta.title || "叙事档案")} | ALL POWER V5.0`;
  });
  return router;
}
