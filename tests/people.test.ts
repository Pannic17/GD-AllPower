import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { peopleData, characterPath, historicalData } from "../src/data/people";
import { archive } from "../src/data/archive";
let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});
async function open(path: string) {
  const router = createArchiveRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, {
    global: { plugins: [router] },
    attachTo: document.body,
  });
  await flushPromises();
  return { router, app: wrapper };
}
describe("character dossiers and historical people", () => {
  it("places separate character and relationship pages immediately after the map", async () => {
    const { app } = await open("/characters");
    const navigation = app.findAll("#nav a").map((a) => a.attributes("href"));
    expect(navigation.slice(0, 7)).toEqual([
      "/city",
      "/districts",
      "/map",
      "/characters",
      "/relationships",
      "/parties",
      "/chapters",
    ]);
    expect(app.findAll(".person-card")).toHaveLength(54);
    expect(app.findAll(".faction-section")).toHaveLength(8);
    expect(
      app
        .findAll(".person-card img")
        .every((img) => img.attributes("src")?.endsWith(".webp")),
    ).toBe(true);
    expect(new Set(peopleData.characters.map((p) => p.portrait.src)).size).toBe(
      54,
    );
  });
  it("restores faction filters, searches portraits, and opens a dedicated profile", async () => {
    const { app, router } = await open("/characters?faction=medicine");
    expect(app.findAll(".person-card")).toHaveLength(8);
    expect(app.find(".faction-section").attributes("data-faction")).toBe(
      "medicine",
    );
    await app.find('input[aria-label="搜索人物"]').setValue("Caldwell");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(1);
    await app.find(".person-card h3 a").trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe(characterPath("C40")),
    );
    await flushPromises();
    expect(app.find("main").text()).toContain("危地马拉");
    expect(app.find("main").text()).toContain("患者");
    expect(app.find(".person-hero img").attributes("alt")).toContain("虚构");
  });
  it("validates all character routes and updates reused profile pages without stale identity", async () => {
    const { app, router } = await open(characterPath("C05"));
    expect(app.find("main").text()).toContain("所有路线必然存活");
    expect(app.find("main").text()).toContain("跨性别女性");
    await router.push(characterPath("C02"));
    await flushPromises();
    expect(app.find("h1").text()).toBe("Robert Shaw");
    expect(app.find(".person-background").text()).toContain("仍然留在新迦太基");
    expect(app.find(".person-background").text()).toContain("此后才赴好莱坞");
    for (const p of peopleData.characters) {
      await router.push(`/characters/${p.slug}`);
      expect(router.currentRoute.value.name).not.toBe("not-found");
    }
    await router.push("/characters/does-not-exist");
    expect(router.currentRoute.value.name).toBe("not-found");
  });
  it("filters relationships, switches the graph center by keyboard, and opens all records", async () => {
    const { app, router } = await open(
      "/relationships?person=C06&type=betrayal",
    );
    expect(app.findAll(".relationship-record")).toHaveLength(2);
    await app
      .find('g[aria-label="以Simone Carter为中心查看关系"]')
      .trigger("keydown", { key: "Enter" });
    await flushPromises();
    expect(router.currentRoute.value.query.person).toBe("C05");
    expect(app.findAll(".relationship-record")).toHaveLength(1);
    await app.find('select[aria-label="选择关系中心人物"]').setValue("all");
    await flushPromises();
    await app.find('select[aria-label="筛选关系类型"]').setValue("");
    await flushPromises();
    expect(router.currentRoute.value.query.person).toBe("all");
    expect(app.findAll(".relationship-record")).toHaveLength(
      archive.relationships.length,
    );
    expect(app.find(".relations-overview").exists()).toBe(true);
  });
  it("keeps actual people and sourced context separate inside fictional mission details", async () => {
    const { app, router } = await open("/missions?mission=M01");
    const context = app.find("dialog .historical-context");
    expect(context.exists()).toBe(true);
    expect(context.text()).toContain("角色原型参照");
    expect(context.text()).toContain("Vivian Malone");
    expect(context.text()).toContain("George Wallace");
    expect(
      context
        .findAll("a.historical-source")
        .every((a) => a.attributes("href")?.startsWith("https://")),
    ).toBe(true);
    await router.push("/missions?mission=M55");
    await flushPromises();
    expect(app.find("dialog .historical-context").text()).toContain("1989");
    expect(app.find("dialog .historical-context").text()).toContain("1972");
  });
  it("provides event archives when a task has no named historical-person prototype", async () => {
    const { app } = await open("/missions?mission=M09");
    const context = app.find("dialog .historical-context");
    expect(context.text()).toContain("历史背景资料");
    expect(context.findAll(".historical-person-card")).toHaveLength(0);
    expect(context.find("a.historical-source").attributes("href")).toContain(
      "glbthistory.org",
    );
  });
  it("keeps the historical index searchable without assigning fictional deeds to real people", async () => {
    const { app } = await open("/history?q=Buxtun");
    expect(
      app.findAll(".historical-people-index .historical-person-card"),
    ).toHaveLength(1);
    expect(app.find(".historical-people-index").text()).toContain(
      "Peter Buxtun",
    );
    expect(historicalData.people).toHaveLength(42);
    const { peopleForMission } = await import("../src/data/people");
    for (const m of archive.missions)
      expect(
        peopleForMission(m).every(
          (entry) => entry.person && entry.person.sources.length,
        ),
      ).toBe(true);
  });
});
