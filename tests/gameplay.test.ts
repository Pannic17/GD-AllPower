import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { coreActionLevels } from "../src/data/core-action-levels";
import {
  communityGameplay,
  computeCommunityPlan,
} from "../src/data/community-gameplay";

let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});
async function open(path: string) {
  const router = createArchiveRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, { global: { plugins: [router] } });
  await flushPromises();
  return { app: wrapper, router };
}

describe("gameplay systems and community readiness", () => {
  it("merges valid pressure notes into the single wanted system and preserves the closing title", async () => {
    const { app } = await open("/gameplay/resources");
    expect(app.findAll("#wanted-level, #watch-level, .gp-lab")).toHaveLength(0);
    expect(app.findAll('[data-core-metric="wanted"]')).toHaveLength(1);
    const wantedNotes = app.get(".cal-wanted-module .cal-wanted-notes");
    for (const note of coreActionLevels.wantedNotes)
      expect(wantedNotes.text()).toContain(note.text);
    const coda = app.get("#core-action-levels #pressure");
    expect(coda.element.tagName).toBe("FOOTER");
    expect(
      coda.findAll(".cal-coda-title > span").map((line) => line.text()),
    ).toEqual(["追捕结束，星级清零。", "政治关注另有节奏。"]);
    expect(coda.element.nextElementSibling).toBeNull();
    expect(app.findAll("#pressure")).toHaveLength(1);
  });

  it("blocks a funded clinic without qualified staff or public governance and preserves crisis conditions", () => {
    const clinic = communityGameplay.projects.find(
      (project) => project.id === "clinic",
    )!;
    const ready = {
      space: true,
      people: true,
      supply: true,
      governance: true,
      funded: true,
      crisis: false,
    };
    expect(computeCommunityPlan(clinic, ready).canTrial).toBe(true);
    for (const key of ["people", "governance"] as const) {
      const result = computeCommunityPlan(clinic, { ...ready, [key]: false });
      expect(result.canTrial).toBe(false);
      expect(result.missing.map((gap) => gap.id)).toContain(key);
    }
    expect(
      computeCommunityPlan(clinic, { ...ready, funded: false }).status,
    ).toBe("funding-gap");
    const recovery = computeCommunityPlan(clinic, { ...ready, crisis: true });
    expect(recovery.status).toBe("recovery-ready");
    expect(recovery.canTrial).toBe(false);
    expect(ready.crisis).toBe(false);
  });

  it("opens F1 and F2 through the live navigation and updates their teaching interactions", async () => {
    const { app, router } = await open("/gameplay/resources");
    expect(app.find("main h1").text()).toContain("行动资源");
    const coreSection = app.get("#core-action-levels").element;
    const resourceSection = app.get("#resources").element;
    const moneySection = app.get("#money").element;
    expect(coreSection.nextElementSibling).toBe(moneySection);
    expect(app.findAll("#money")).toHaveLength(1);
    expect(app.findAll(".gp-resource-picker button")).toHaveLength(9);
    expect(
      app
        .findAll(".gp-resource-picker button")
        .some((button) => button.text().includes("金钱与资产")),
    ).toBe(false);
    expect(
      moneySection.compareDocumentPosition(resourceSection) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      coreSection.compareDocumentPosition(resourceSection) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      app
        .find('.nav-item[data-navigation-item="F1"]')
        .attributes("aria-current"),
    ).toBe("page");
    const wanted = app.get('[data-core-metric="wanted"]');
    const monitoring = app.get('[data-core-metric="surveillance"]');
    await monitoring.findAll(".cal-step")[2]!.trigger("click");
    const highest = wanted.findAll(".cal-step")[4]!;
    await highest.trigger("click");
    expect(wanted.attributes("data-level")).toBe("5");
    expect(app.get(".cal-wanted-detail").text()).toContain(
      "不自动出动军队或解锁终章",
    );
    await highest.trigger("click");
    expect(wanted.attributes("data-level")).toBe("0");
    expect(monitoring.attributes("data-level")).toBe("3");
    expect(app.get(".cal-wanted-detail").text()).toContain("不留犯罪记录");
    await app.find('.nav-item[data-navigation-item="F2"]').trigger("click");
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/gameplay/community"),
    );
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/gameplay/community");
    expect(document.title).toBe("社区建设 | ALL POWER V5.0");
    expect(app.findAll(".gp-community-account-grid .gp-card")).toHaveLength(2);
    await app.find("#community-project").setValue("clinic");
    for (const checkbox of app
      .findAll('.gp-community-planner input[type="checkbox"]')
      .slice(0, 5))
      await checkbox.setValue(true);
    expect(app.find(".gp-result").attributes("data-plan-status")).toBe(
      "trial-ready",
    );
    await app
      .findAll('.gp-community-planner input[type="checkbox"]')[5]!
      .setValue(true);
    expect(app.find(".gp-result").attributes("data-plan-status")).toBe(
      "recovery-ready",
    );
    await app.find("#community-project").setValue("food");
    expect(app.find(".gp-result").attributes("data-plan-status")).toBe(
      "preparing",
    );
    expect(app.find(".gp-result").text()).toContain("安排合适人手");
  });
});
