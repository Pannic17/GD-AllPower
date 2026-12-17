import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { party, partyOwnership } from "../src/data/parties";
import { partyTimeline } from "../src/data/party-timeline";
import { archive, characterById } from "../src/data/archive";
import { peopleData, characterPath } from "../src/data/people";
import { useConceptGallery } from "../src/composables/useConceptGallery";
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
  useConceptGallery().close();
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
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
  return { app: wrapper, router };
}
describe("party introduction and family classification", () => {
  it("separates family from independent movements in both character and relation filters", async () => {
    const { app, router } = await open("/characters?faction=family");
    expect(app.findAll(".person-card")).toHaveLength(3);
    expect(
      peopleData.characters
        .filter((c) => c.factionId === "family")
        .map((c) => c.id),
    ).toEqual(["C14", "C15", "C16"]);
    await router.push("/characters?faction=movements");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(9);
    expect(app.find("main").text()).toContain("社会与关联组织");
    await router.push("/characters/audrey-dawson#relationships");
    await flushPromises();
    expect(
      app
        .find('select[aria-label="筛选关联人物派系"] option[value="family"]')
        .exists(),
    ).toBe(true);
    expect(
      app
        .find('select[aria-label="筛选关联人物派系"] option[value="movements"]')
        .exists(),
    ).toBe(true);
  });
  it("places the party before the other factions introduction with explicit historical boundaries", async () => {
    const { app } = await open("/parties");
    expect(
      app
        .findAll("#nav .nav-item")
        .slice(6, 8)
        .map((a) => a.text()),
    ).toEqual(["C1党派介绍", "C2其他势力"]);
    expect(app.find("h1").text()).toContain("黑豹解放党");
    expect(app.findAll(".party-platform article")).toHaveLength(10);
    const offices = app.find(".party-offices");
    expect(offices.findAll(".office-branch")).toHaveLength(3);
    const members = offices.findAll(".party-person");
    expect(members).toHaveLength(12);
    expect(new Set(members.map((m) => m.attributes("href"))).size).toBe(12);
    const simone = members.find((m) => m.text().includes("Simone Carter"))!;
    expect(simone.attributes("href")).toContain("/protagonist");
    expect(simone.find("img").attributes("src")).toContain("c05-bust.webp");
    const central = offices.find(".office-branch").text();
    expect(central).toContain("Evelyn Brooks");
    expect(central).not.toContain("Simone Carter");
    expect(app.findAll(".party-timeline [data-phase-id]")).toHaveLength(6);
    expect(app.find("#historical-party").text()).toContain("真实黑豹党");
    expect(app.find("#governance").text()).toContain("制度设计草案");
    expect(party.artworks).toHaveLength(4);
    expect(app.find("main a[download]").attributes("href")).toContain(
      "ALL_POWER_Party_Atlas.md",
    );
  });
  it("restores a selected political current and updates it through the interactive controls", async () => {
    const { app, router } = await open("/parties?line=C02");
    expect(app.find(".party-current-detail").text()).toContain("Robert Shaw");
    await app.findAll(".party-current-controls button")[3]!.trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C04");
    expect(app.find(".party-current-detail").text()).toContain("Ed Crawford");
    await router.push("/parties?line=unknown");
    await flushPromises();
    expect(app.find(".party-current-detail").text()).toContain("Trey Maxwell");
  });
  it("publishes all ten unchanged demands and keeps their related missions available", async () => {
    const { app } = await open("/parties");
    expect(app.find("#manifesto-title").text()).toBe(
      party.platform.publication.title,
    );
    const points = app.findAll(".party-platform article");
    expect(points).toHaveLength(10);
    for (const [index, point] of points.entries()) {
      const expected = party.platform.points[index]!;
      expect(point.find("h3").text()).toBe(expected.title);
      expect(point.find("p").text()).toBe(expected.text);
      expect(point.findAll("details .linked")).toHaveLength(
        expected.missionIds.length,
      );
    }
    expect(app.find(".party-manifesto-footer").text()).toContain(
      party.platform.publication.imprint,
    );
    expect(app.findAll(".party-offices .character-portrait img")).toHaveLength(
      12,
    );
  });
  it("reads every leader's three positions and supports keyboard selection without losing the page anchor", async () => {
    const { app, router } = await open("/parties?line=C02#currents");
    const buttons = app.findAll(".party-current-controls button");
    await buttons[1]!.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C03");
    expect(router.currentRoute.value.hash).toBe("#currents");
    expect(document.activeElement).toBe(buttons[2]!.element);
    for (const [index, current] of party.currents.entries()) {
      await buttons[index]!.trigger("click");
      await flushPromises();
      expect(buttons[index]!.attributes("aria-pressed")).toBe("true");
      expect(app.findAll(".party-current-theses li")).toHaveLength(3);
      const detail = app.find(".party-current-detail");
      expect(detail.find("h3").text()).toBe(current.presentation.headline);
      expect(detail.text()).toContain(current.text);
      expect(detail.find(".party-current-tension").text()).toContain(
        current.presentation.tension,
      );
    }
    await buttons[3]!.trigger("keydown", { key: "Home" });
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C01");
  });
  it("defaults to a complete static reading for reduced motion and lets readers explicitly enable or pause it", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { app } = await open("/parties#currents");
    const toggle = app.find(".party-motion-toggle");
    expect(toggle.attributes("aria-pressed")).toBe("false");
    expect(app.find(".party-currents").classes()).not.toContain(
      "is-motion-active",
    );
    expect(app.findAll(".party-current-theses li")).toHaveLength(3);
    await toggle.trigger("click");
    expect(toggle.attributes("aria-pressed")).toBe("true");
    expect(app.find(".party-currents").classes()).toContain("is-motion-active");
    await toggle.trigger("click");
    expect(app.find(".party-currents").classes()).not.toContain(
      "is-motion-active",
    );
    expect(app.findAll(".party-current-theses li")).toHaveLength(3);
  });
  it("preserves the reading position on query changes and still follows a new section anchor", () => {
    const router = createArchiveRouter(createMemoryHistory());
    const scroll = router.options.scrollBehavior!;
    const from = {
      ...router.resolve("/parties?line=C01#currents"),
      name: "parties",
    };
    const to = {
      ...router.resolve("/parties?line=C02#currents"),
      name: "parties",
    };
    expect(scroll(to, from, null)).toBe(false);
    expect(
      scroll(
        { ...router.resolve("/parties?line=C02#platform"), name: "parties" },
        to,
        null,
      ),
    ).toEqual({ el: "#platform", top: 24 });
  });
  it("combines the six organization phases and leadership periods into one illustrated timeline", async () => {
    const { app } = await open("/parties");
    const history = app.find("#leadership");
    expect(history.find("#phases").exists()).toBe(true);
    const navigation = app
      .findAll(".party-navigation a")
      .filter((link) => /领导|历程/.test(link.text()));
    expect(navigation).toHaveLength(1);
    expect(navigation[0]!.text()).toBe("历程与领导权");
    const stages = history.findAll(".party-timeline > li[data-phase-id]");
    expect(stages).toHaveLength(6);
    expect(
      new Set(
        stages.map((stage) =>
          stage.find(".party-history-art img").attributes("src"),
        ),
      ).size,
    ).toBe(6);
    for (const { phase, leadership, art } of partyTimeline) {
      const stage = history.find(`[data-phase-id="${phase.id}"]`);
      expect(stage.find(".party-history-date").text()).toContain(
        leadership.years,
      );
      expect(stage.text()).toContain(phase.title);
      expect(stage.text()).toContain(phase.text);
      expect(stage.find(".party-history-art img").attributes("src")).toContain(
        art.src,
      );
      const record = stage.find("details.party-history-record");
      expect(record.find("summary").text()).toContain(leadership.missions);
      expect(record.text()).toContain(leadership.note);
      const leader = stage.find(".party-history-leader");
      expect(leader.text()).toContain(leadership.leader);
      expect(leader.findAll(".character-portrait img")).toHaveLength(
        phase.leaderIds.length,
      );
      for (const id of phase.leaderIds)
        expect(leader.text()).toContain(characterById(id)!.role);
      expect(
        stage
          .findAll(".party-history-missions .linked")
          .map((button) => button.text().split(" · ")[0]),
      ).toEqual(phase.missionIds);
    }
    expect(history.findAll(".party-history-events")).toHaveLength(2);
    expect(
      history.find('[data-phase-id="dark"] .party-history-date').text(),
    ).toContain("1969—1971");
    expect(
      history.find('[data-phase-id="dark"] .party-history-events').text(),
    ).toContain("1969—1970");
    expect(
      history.find('[data-phase-id="return"] .party-history-date').text(),
    ).toContain("1971—1972");
    expect(
      history.find('[data-phase-id="return"] .party-history-events').text(),
    ).toContain("1970—1972");
    const last = history.find('[data-phase-id="last"]');
    expect(last.find("details.party-history-record summary").text()).toContain(
      "M61—M64",
    );
    expect(
      last
        .findAll(".party-history-missions .linked")
        .some((button) => button.text().startsWith("M59 ·")),
    ).toBe(true);
    const after = history.find('[data-phase-id="after"] .party-history-leader');
    expect(after.text()).toContain("统一组织覆灭");
    expect(after.find(".character-portrait").exists()).toBe(false);
    expect(
      history.findAll('.party-final-routes a[href*="/routes/"]'),
    ).toHaveLength(5);
  });
  it("explains each transfer of power without hiding its causes inside the tenure record", async () => {
    const { app } = await open("/parties#leadership");
    const history = app.find("#leadership");
    expect(history.findAll(".party-history-handoff")).toHaveLength(6);
    for (const entry of partyTimeline) {
      const stage = history.find(`[data-phase-id="${entry.phaseId}"]`);
      const handoff = stage.find(".party-history-handoff");
      expect(handoff.isVisible()).toBe(true);
      expect(handoff.find("h4").text()).toBe(entry.handoff.title);
      const pair = handoff.find(".party-handoff-pair");
      expect(pair.text()).toContain(entry.handoff.from);
      expect(pair.text()).toContain(entry.handoff.to);
      const paragraphs = handoff.findAll("p");
      for (const explanation of [entry.handoff.cause, entry.handoff.change]) {
        const paragraph = paragraphs.find((item) =>
          item.text().includes(explanation),
        );
        expect(paragraph?.isVisible()).toBe(true);
      }
      expect(
        stage.find(".party-history-record").attributes("open"),
      ).toBeUndefined();
      expect(
        handoff
          .findAll(".party-handoff-missions .linked")
          .map((button) => button.text().split(" · ")[0]),
      ).toEqual(entry.handoff.missionIds);
    }
  });
  it("distinguishes the judicial vacuum behind Evelyn's interim role from Trey's later release and restoration", async () => {
    const { app } = await open("/parties#leadership");
    const interim = partyTimeline.find((entry) => entry.phaseId === "dark")!;
    expect(interim.handoff.from).toContain("Robert Shaw");
    expect(interim.handoff.to).toContain("Evelyn Brooks");
    expect(interim.handoff.missionIds).toEqual(["M38", "M40", "M41", "M42"]);
    expect(interim.leadership.missions).toBe("M42—M49");
    const interimCard = app.find(
      '[data-phase-id="dark"] .party-history-handoff',
    );
    expect(interimCard.text()).toContain("M41");
    expect(interimCard.text()).toContain("Robert");
    expect(interimCard.text()).toMatch(/履职/);

    const restored = partyTimeline.find((entry) => entry.phaseId === "return")!;
    expect(restored.handoff.from).toContain("Evelyn Brooks");
    expect(restored.handoff.to).toContain("Trey Maxwell");
    expect(restored.handoff.missionIds.slice(0, 3)).toEqual([
      "M47",
      "M48",
      "M49",
    ]);
    expect(restored.leadership.missions).toBe("M49—M59");
    expect(
      app.find('[data-phase-id="return"] .party-history-date').text(),
    ).toContain("1971—1972");
    expect(app.findAll("[data-era-screen]")).toHaveLength(7);
    expect(app.findAll("[data-phase-id]")).toHaveLength(6);
  });
  it("gives the bombing its own era between Robert's first term and Evelyn's interim role without inventing another leadership period", async () => {
    const { app } = await open("/parties#leadership");
    const history = app.find("#leadership");
    const screens = history.findAll("[data-era-screen]");
    expect(
      screens.map((screen) => screen.attributes("data-era-screen")),
    ).toEqual([
      "golden",
      "empty",
      "blackwood",
      "dark",
      "return",
      "last",
      "after",
    ]);
    expect(screens.every((screen) => screen.isVisible())).toBe(true);
    expect(history.findAll("[data-phase-id]")).toHaveLength(6);
    expect(history.findAll("[data-event-id]")).toHaveLength(1);
    const bombing = history.find('[data-event-id="blackwood"]');
    expect(bombing.attributes("data-phase-id")).toBeUndefined();
    expect(bombing.text()).toContain("Blackwood");
    const missions = bombing
      .findAll(".linked")
      .map((link) => link.text().split(" · ")[0]);
    expect(missions).toContain("M34");
    expect(missions).toContain("M35");
    for (const name of ["Robert", "Franklin", "Evelyn", "Ed", "Simone"])
      expect(bombing.text()).toContain(name);
    const impacts = bombing.findAll(".party-era-impacts > div");
    expect(impacts).toHaveLength(3);
    expect(impacts.map((impact) => impact.find("h4").text())).toEqual([
      "行政与协调",
      "群众与经济",
      "行动与地下网络",
    ]);
    const firstRobert = history.find('[data-phase-id="empty"]');
    expect(
      firstRobert.find("details.party-history-record summary").text(),
    ).toContain("M21—M41");
    expect(firstRobert.find(".party-history-leader").text()).toContain(
      "Robert Shaw",
    );
    expect(
      history.find('[data-phase-id="dark"] .party-history-leader').text(),
    ).toContain("Evelyn Brooks");
  });
  it("provides seven named era destinations and previous, next, and motion controls without auto-scrolling", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { app } = await open("/parties#leadership");
    const history = app.find("#leadership");
    const destinations = history.findAll(".party-era-nav button");
    const screens = history.findAll("[data-era-screen]");
    expect(destinations).toHaveLength(7);
    for (const [index, destination] of destinations.entries()) {
      expect(destination.attributes("aria-label")).toMatch(/^跳转到.+/);
      expect(screens[index]!.attributes("id")).toBe(
        `era-${screens[index]!.attributes("data-era-screen")}`,
      );
    }
    const previous = history.find('button[aria-label="上一时代"]');
    const next = history.find('button[aria-label="下一时代"]');
    const motion = history.find(
      '.party-era-motion[aria-label="切换时间轴动效"]',
    );
    expect(previous.exists()).toBe(true);
    expect(next.exists()).toBe(true);
    expect(motion.attributes("aria-pressed")).toBe("true");
    expect(history.classes()).toContain("is-era-motion");
    const scroll = vi.mocked(HTMLElement.prototype.scrollIntoView);
    scroll.mockClear();
    await next.trigger("click");
    expect(scroll).toHaveBeenLastCalledWith({
      block: "start",
      behavior: "smooth",
    });
    expect(scroll.mock.instances.at(-1)).toBe(screens[1]!.element);
    await destinations[3]!.trigger("click");
    expect(scroll.mock.instances.at(-1)).toBe(screens[3]!.element);
    await motion.trigger("click");
    expect(motion.attributes("aria-pressed")).toBe("false");
    expect(history.classes()).not.toContain("is-era-motion");
    await destinations[6]!.trigger("click");
    expect(scroll).toHaveBeenLastCalledWith({
      block: "start",
      behavior: "instant",
    });
    expect(scroll.mock.instances.at(-1)).toBe(screens[6]!.element);
    expect(
      history
        .findAll("[data-era-screen]")
        .every((screen) => screen.isVisible()),
    ).toBe(true);
  });
  it("keeps all era content visible by default for reduced motion and toggles its enhancement independently", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { app } = await open("/parties#leadership");
    const history = app.find("#leadership");
    const motion = history.find(".party-era-motion");
    expect(motion.attributes("aria-pressed")).toBe("false");
    expect(history.classes()).not.toContain("is-era-motion");
    expect(history.findAll("[data-era-screen]")).toHaveLength(7);
    expect(
      history
        .findAll("[data-era-screen]")
        .every((screen) => screen.isVisible()),
    ).toBe(true);
    await motion.trigger("click");
    expect(motion.attributes("aria-pressed")).toBe("true");
    expect(history.classes()).toContain("is-era-motion");
    expect(app.find(".party-currents").classes()).not.toContain(
      "is-motion-active",
    );
    await motion.trigger("click");
    expect(history.classes()).not.toContain("is-era-motion");
    expect(
      history
        .findAll("[data-era-screen]")
        .every((screen) => screen.isVisible()),
    ).toBe(true);
  });
  it("shows only party-related ownership records with their established positions", async () => {
    const { app } = await open("/parties");
    const ownership = app.find("details.party-history-ownership");
    expect(ownership.attributes("open")).toBeUndefined();
    expect(ownership.findAll("tbody tr")).toHaveLength(partyOwnership.length);
    await ownership.find("summary").trigger("click");
    expect(ownership.attributes()).toHaveProperty("open");
    expect(ownership.findAll("thead th").map((cell) => cell.text())).toEqual([
      "人物",
      "职位／身份",
      "任务范围",
      "人物高潮",
    ]);
    expect(partyOwnership.map((row) => row.character.id)).toEqual([
      "C05",
      "C01",
      "C02",
      "C03",
      "C04",
      "C10",
      "C06",
      "C13",
    ]);
    for (const [index, row] of partyOwnership.entries()) {
      const cells = ownership.findAll("tbody tr")[index]!.findAll("td");
      expect(cells.map((cell) => cell.text())).toEqual([
        row.character.name,
        row.character.role,
        row.missions,
        row.climax,
      ]);
      expect(cells[0]!.find("a").attributes("href")).toContain(
        characterPath(row.character.id),
      );
    }
    for (const excluded of [
      "Richard Hale",
      "Vivian Carter",
      "Leon Brooks",
      "Clarence 'Clay' Redmond",
      "Richard Noland",
    ]) {
      expect(ownership.text()).not.toContain(excluded);
      expect(archive.ownership.some((row) => row[0] === excluded)).toBe(true);
    }
    expect(ownership.text()).toContain("大学教师、独立政治盟友");
  });
  it("opens timeline scenes in the shared concept gallery", async () => {
    const { app, router } = await open("/parties");
    await app.find(".party-history-art button").trigger("click");
    await flushPromises();
    const gallery = app.find("dialog.concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain(
      partyTimeline[0]!.art.src,
    );
    await router.push("/characters?faction=family");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
  it("opens party illustrations in the shared keyboard gallery and closes it when navigating", async () => {
    const { app, router } = await open("/parties");
    await app.find(".place-hero button").trigger("click");
    await flushPromises();
    const gallery = app.find("dialog.concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain(
      "founding-hall.webp",
    );
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      "survival-programs.webp",
    );
    await router.push("/characters?faction=family");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
});
