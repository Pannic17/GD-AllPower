import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import {
  collapseRoutes,
  partyDynamics,
  trendPath,
} from "../src/data/party-dynamics";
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

describe("interactive party development and collapse", () => {
  it("restores lab navigation, supports keyboard tabs and keeps the historical reader intact", async () => {
    const { app, router } = await open(
      "/parties?lab=power&line=C02#party-dynamics",
    );
    const tabs = app.findAll('.party-lab-tabs [role="tab"]');
    const panelIds = ["development", "power", "votes", "collapse"];
    function expectOnlyPanel(id: string) {
      for (const panel of panelIds)
        expect(app.find(`#party-lab-panel-${panel}`).isVisible()).toBe(
          panel === id,
        );
      expect(
        tabs.filter((tab) => tab.attributes("aria-selected") === "true"),
      ).toHaveLength(1);
    }
    expectOnlyPanel("power");
    expect(tabs[1]!.attributes("tabindex")).toBe("0");
    await tabs[1]!.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expectOnlyPanel("votes");
    expect(document.activeElement).toBe(tabs[2]!.element);
    expect(router.currentRoute.value.query).toEqual({
      lab: "votes",
      line: "C02",
    });
    expect(router.currentRoute.value.hash).toBe("#party-dynamics");
    await tabs[2]!.trigger("keydown", { key: "ArrowLeft" });
    await flushPromises();
    expectOnlyPanel("power");
    await tabs[1]!.trigger("keydown", { key: "End" });
    await flushPromises();
    expectOnlyPanel("collapse");
    await tabs[3]!.trigger("keydown", { key: "Home" });
    await flushPromises();
    expectOnlyPanel("development");
    expect(document.activeElement).toBe(tabs[0]!.element);
    await router.push("/parties?lab=unknown&line=C02#party-dynamics");
    await flushPromises();
    expectOnlyPanel("development");
    expect(app.findAll("#historical-party .history-primer-topic")).toHaveLength(
      14,
    );
  });

  it("scrubs both event controls, respects boundaries and distinguishes organizational collapse from community survival", async () => {
    const { app } = await open("/parties?lab=development");
    const range = app.find("#party-stage");
    const jump = app.find("#party-stage-jump");
    const blackwood = partyDynamics.milestones.findIndex((point) =>
      point.missionIds.includes("M31"),
    );
    const collapse = partyDynamics.milestones.findIndex((point) =>
      point.missionIds.includes("M60"),
    );
    await range.setValue(String(blackwood));
    expect((jump.element as HTMLSelectElement).value).toBe(String(blackwood));
    expect(range.attributes("aria-valuetext")).toContain("Blackwood");
    expect(app.find(".party-stage-readout").text()).toContain(
      partyDynamics.milestones[blackwood]!.title,
    );
    await jump.setValue("0");
    expect((range.element as HTMLInputElement).value).toBe("0");
    expect(
      app.find('button[aria-label="上一个叙事阶段"]').attributes(),
    ).toHaveProperty("disabled");
    expect(
      app.find('button[aria-label="下一个叙事阶段"]').attributes("disabled"),
    ).toBeUndefined();
    await app.find('button[aria-label="下一个叙事阶段"]').trigger("click");
    expect((range.element as HTMLInputElement).value).toBe("1");
    await jump.setValue(String(collapse));
    expect((range.element as HTMLInputElement).value).toBe(String(collapse));
    expect(
      app.find('button[aria-label="下一个叙事阶段"]').attributes("disabled"),
    ).toBeUndefined();
    expect(
      app.findAll(".party-chart-legend li").map((item) => item.text()),
    ).toEqual(["社区建设", "政党力量", "犯罪经济依赖"]);
    expect(
      app.findAll(".party-stage-readout dd").map((item) => item.text()),
    ).toEqual(["中", "统一组织不存在", "中"]);
    expect(app.findAll("path[data-trend]")).toHaveLength(3);
    expect(trendPath("community")).toContain("C");
    expect(trendPath("community")).toContain("L");
    expect(app.find(".party-stage-readout").text()).toContain("M60");
    await jump.setValue(String(partyDynamics.milestones.length - 1));
    expect(
      app.find('button[aria-label="下一个叙事阶段"]').attributes(),
    ).toHaveProperty("disabled");
    expect(app.find(".party-stage-readout").text()).toContain("革命之后");
    const endpoint = partyDynamics.milestones[collapse]!;
    expect(endpoint.values.organization).toBe(0);
    expect(endpoint.values.community).toBeGreaterThan(0);
    expect(endpoint.values.crime).toBeGreaterThan(0);
    for (const point of partyDynamics.milestones)
      for (const value of Object.values(point.values))
        if (value !== null) {
          expect(Number.isFinite(value)).toBe(true);
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(100);
        }
    const original = partyDynamics.milestones[3]!.values.organization;
    try {
      partyDynamics.milestones[3]!.values.organization = null;
      const path = trendPath("organization");
      expect(path).not.toMatch(/NaN|Infinity/);
      expect(path.match(/M/g)).toHaveLength(2);
    } finally {
      partyDynamics.milestones[3]!.values.organization = original;
    }
  });

  it("previews one of five exclusive finales while preserving M60 and both protagonists' fixed outcomes", async () => {
    const { app } = await open("/parties?lab=collapse");
    const choices = app.findAll(".party-collapse-choices button");
    expect(choices).toHaveLength(5);
    for (const [index, route] of collapseRoutes.entries()) {
      await choices[index]!.trigger("click");
      expect(
        choices.filter(
          (button) => button.attributes("aria-pressed") === "true",
        ),
      ).toHaveLength(1);
      expect(choices[index]!.attributes("aria-pressed")).toBe("true");
      const detail = app.find(".party-collapse-detail");
      expect(detail.text()).toContain(route.route.peak);
      expect(detail.text()).toContain(route.fracture);
      expect(detail.find(".party-collapse-fixed").text()).toContain("M60");
      expect(detail.find(".party-collapse-fixed").text()).toContain(
        "统一PLP覆灭",
      );
      expect(detail.find(".party-collapse-legacy aside").text()).toContain(
        "Robert在M60之后于E01赴好莱坞",
      );
      expect(detail.find(".party-collapse-legacy aside").text()).toContain(
        "Simone所有正式路线存活",
      );
      expect(
        detail.find(".party-collapse-links a").attributes("href"),
      ).toContain(`/routes/${route.id.toLowerCase()}`);
      expect(
        detail
          .findAll(".party-collapse-links .linked")
          .map((button) => button.text().split(" · ")[0]),
      ).toEqual(route.route.missionIds);
    }
    expect(app.find(".party-collapse > .party-lab-note").text()).toContain(
      "五条路线互斥",
    );
  });
});
