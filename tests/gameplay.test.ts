import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { describePressure } from "../src/data/resource-gameplay";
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
  it("clears criminal heat without records while political monitoring can remain", () => {
    const current = describePressure({ wanted: 0, watch: 3 });
    expect(current.response).toContain("没有当前追捕");
    expect(current.political).toBe("干扰与施压");
    expect(current.criminalRecord).toContain("不生成或保留犯罪记录");
    expect(describePressure({ wanted: 5, watch: 1 }).military).toContain(
      "独立的剧情及权限",
    );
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
    expect(
      coreSection.compareDocumentPosition(resourceSection) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      app
        .find('.nav-item[data-navigation-item="F1"]')
        .attributes("aria-current"),
    ).toBe("page");
    await app.findAll(".gp-preset-buttons button")[1]!.trigger("click");
    await flushPromises();
    expect(app.find("#wanted-level").element).toHaveProperty("value", "0");
    expect(app.find(".gp-result").text()).toContain("不生成或保留犯罪记录");
    await app.find("#wanted-level").setValue("5");
    await flushPromises();
    expect(app.find(".gp-result").text()).toContain("独立的剧情及权限");
    await app.find('.nav-item[data-navigation-item="F2"]').trigger("click");
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/gameplay/community"),
    );
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/gameplay/community");
    expect(document.title).toBe("社区建设 | ALL POWER V5.0");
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
