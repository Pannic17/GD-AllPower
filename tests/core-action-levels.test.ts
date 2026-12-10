import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ActionResourceLevels from "../src/components/ActionResourceLevels.vue";
import {
  coreActionLevels,
  applyActionScenario,
  createActionDemoState,
  currentActionLevel,
  setActionLevel,
  stopImmediatePursuit,
} from "../src/data/core-action-levels";

describe("one shared reputation with group reactions", () => {
  it("keeps both increase and decrease guides as visible text outside the matching compact cards", async () => {
    const app = mount(ActionResourceLevels);
    try {
      for (const metric of ["surveillance", "reputation"]) {
        const card = app.get(`[data-core-metric="${metric}"]`);
        expect(
          card.findAll(
            "details, dl, a, [data-level-change-guide], .cal-reputation-pressure",
          ),
        ).toHaveLength(0);
        const guide = app.get(
          `#core-level-changes [data-level-change-guide="${metric}"]`,
        );
        expect(
          guide.findAll("details, summary, button, input, select"),
        ).toHaveLength(0);
        const source = coreActionLevels.systems.find(
          (system) => system.id === metric,
        )!.changeGuide!;
        for (const direction of ["increase", "decrease"] as const) {
          const section = guide.get(`[data-change-direction="${direction}"]`);
          expect(section.isVisible()).toBe(true);
          for (const entry of source[direction])
            expect(section.text()).toContain(entry.description);
        }
      }
      expect(
        app.get('[data-core-metric="surveillance"]').attributes("data-level"),
      ).toBe("1");
      expect(
        app.get('[data-core-metric="reputation"]').attributes("data-level"),
      ).toBe("1");
    } finally {
      app.unmount();
    }
  });
  it("shows one reputation control beside monitoring and puts presets immediately below", async () => {
    const app = mount(ActionResourceLevels);
    try {
      expect(app.findAll('[data-core-metric="reputation"]')).toHaveLength(1);
      expect(app.findAll("[data-reputation-audience]")).toHaveLength(0);
      expect(app.findAll("select, fieldset, .cal-zero")).toHaveLength(0);
      const guides = app.get("#core-level-changes").element;
      const consequences = app.get("#core-level-detail").element;
      expect(consequences.previousElementSibling).toBe(
        app.get(".cal-scenarios").element,
      );
      expect(guides.previousElementSibling).toBe(consequences);
      expect(consequences.nextElementSibling).toBe(guides);
      const panels = app.get(".cal-indicator-panels").element;
      expect(panels.nextElementSibling).toBe(app.get(".cal-scenarios").element);
      for (const id of ["wanted", "surveillance", "reputation"]) {
        expect(
          app.get(`[data-core-metric="${id}"]`).findAll(".cal-step"),
        ).toHaveLength(5);
      }
      expect(
        app.get('[data-core-metric="surveillance"]').attributes("data-level"),
      ).toBe("1");
      expect(
        app.get('[data-core-metric="reputation"]').attributes("data-level"),
      ).toBe("1");
    } finally {
      app.unmount();
    }
  });

  it("updates four read-only reactions from one reputation value without coupling monitoring", async () => {
    const app = mount(ActionResourceLevels);
    try {
      const reputation = app.get('[data-core-metric="reputation"]');
      const choice = reputation.findAll(".cal-step")[3]!;
      await choice.trigger("click");
      await choice.trigger("click");
      expect(reputation.attributes("data-level")).toBe("4");
      const level = coreActionLevels.systems
        .find((system) => system.id === "reputation")!
        .levels.find((item) => item.value === 4)!;
      expect(
        app.get("#core-level-detail .cal-reputation-pressure").text(),
      ).toContain(level.monitoringImpact);
      const expected = coreActionLevels.reputationResponses.find(
        (item) => item.value === 4,
      )!;
      expect(reputation.find(".cal-reputation-pressure").exists()).toBe(false);
      const reactions = app.get("#core-level-detail .cal-reputation-responses");
      for (const text of [
        expected.community,
        expected.allianceEducation,
        expected.governmentBusiness,
        expected.fbiPolice,
      ])
        expect(reactions.text()).toContain(text);
      expect(reactions.findAll("button,input,select")).toHaveLength(0);
      const monitoring = app.get('[data-core-metric="surveillance"]');
      expect(monitoring.attributes("data-level")).toBe("1");
      await monitoring.findAll(".cal-step")[4]!.trigger("click");
      expect(reputation.attributes("data-level")).toBe("4");
      const wanted = app.get('[data-core-metric="wanted"]');
      await wanted.findAll(".cal-step")[2]!.trigger("click");
      await wanted.findAll(".cal-step")[2]!.trigger("click");
      expect(wanted.attributes("data-level")).toBe("0");
      expect(monitoring.attributes("data-level")).toBe("5");
      expect(reputation.attributes("data-level")).toBe("4");
    } finally {
      app.unmount();
    }
  });

  it("shows the requested eight stages and four examples without an extra selected-preset panel", async () => {
    const app = mount(ActionResourceLevels);
    try {
      const stageGroup = app.get(
        '.cal-preset-group[data-preset-kind="story-stage"]',
      );
      expect(
        stageGroup.findAll("button strong").map((item) => item.text()),
      ).toEqual([
        "黑豹党成立",
        "Trey入狱前",
        "Trey入狱后",
        "Blackwood轰炸前",
        "Blackwood轰炸后",
        "Trey获释后",
        "结局前",
        "结局后",
      ]);
      expect(
        app
          .get('.cal-preset-group[data-preset-kind="reading"]')
          .findAll("button"),
      ).toHaveLength(4);
      const wanted = app.get('[data-core-metric="wanted"]');
      await wanted.findAll(".cal-step")[2]!.trigger("click");
      const presets = app.findAll("button[data-scenario-id]");
      expect(presets).toHaveLength(12);
      for (const button of presets) {
        const scenario = coreActionLevels.scenarios.find(
          (item) => item.id === button.attributes("data-scenario-id"),
        )!;
        await button.trigger("click");
        expect(button.attributes("aria-pressed")).toBe("true");
        expect(
          app.findAll('.cal-scenario-buttons button[aria-pressed="true"]'),
        ).toHaveLength(1);
        expect(
          app.get('[data-core-metric="surveillance"]').attributes("data-level"),
        ).toBe(String(scenario.values.surveillance));
        expect(
          app.get('[data-core-metric="reputation"]').attributes("data-level"),
        ).toBe(String(scenario.values.reputation));
        expect(wanted.attributes("data-level")).toBe("3");
        expect(app.findAll(".cal-feedback, .cal-selected-preset")).toHaveLength(
          0,
        );
      }
      await app.get(".cal-reset").trigger("click");
      expect(
        app.findAll('.cal-scenario-buttons button[aria-pressed="true"]'),
      ).toHaveLength(0);
      expect(wanted.attributes("data-level")).toBe("3");
    } finally {
      app.unmount();
    }
  });

  it("loads the confirmed post-bombing snapshot as monitoring one and reputation five", async () => {
    const app = mount(ActionResourceLevels);
    try {
      const wanted = app.get('[data-core-metric="wanted"]');
      await wanted.findAll(".cal-step")[2]!.trigger("click");
      await app.get('button[data-preset-mission="M31"]').trigger("click");
      expect(wanted.attributes("data-level")).toBe("3");
      expect(
        app.get('[data-core-metric="surveillance"]').attributes("data-level"),
      ).toBe("1");
      expect(
        app.get('[data-core-metric="reputation"]').attributes("data-level"),
      ).toBe("5");
    } finally {
      app.unmount();
    }
  });

  it("only reads the selected combination and updates its consequences for all 25 pairs", async () => {
    const app = mount(ActionResourceLevels);
    try {
      const result = app.get("#core-level-detail");
      expect(app.findAll(".cal-level-index")).toHaveLength(0);
      expect(
        result.findAll("button, input, select, textarea, [role='button']"),
      ).toHaveLength(0);
      expect(result.findAll("[data-level-change-guide]")).toHaveLength(0);
      const monitoring = app.get('[data-core-metric="surveillance"]');
      const reputation = app.get('[data-core-metric="reputation"]');
      for (let surveillance = 1; surveillance <= 5; surveillance++) {
        await monitoring
          .findAll(".cal-step")
          [surveillance - 1]!.trigger("click");
        for (let value = 1; value <= 5; value++) {
          await reputation.findAll(".cal-step")[value - 1]!.trigger("click");
          expect(result.attributes("data-combined-surveillance")).toBe(
            String(surveillance),
          );
          expect(result.attributes("data-combined-reputation")).toBe(
            String(value),
          );
          const watch = coreActionLevels.monitoringResponses.find(
            (item) => item.value === surveillance,
          )!;
          const support = coreActionLevels.reputationResponses.find(
            (item) => item.value === value,
          )!;
          for (const expected of [
            watch.governmentBusiness,
            watch.fbiPolice,
            support.community,
            support.allianceEducation,
            support.governmentBusiness,
            support.fbiPolice,
          ])
            expect(result.text()).toContain(expected);
          expect(result.findAll(".cal-institution-response")).toHaveLength(2);
          expect(
            result
              .get('[data-reputation-reaction="community"]')
              .find(".cal-institution-response")
              .exists(),
          ).toBe(false);
          expect(
            result
              .get('[data-reputation-reaction="alliance-education"]')
              .find(".cal-institution-response")
              .exists(),
          ).toBe(false);
          expect(result.get("[data-combined-situation]").text()).toContain(
            value >= 3
              ? surveillance >= 3
                ? "人民支持，与政治压力并存。"
                : "支持已经形成，已知压力仍较低。"
              : surveillance >= 3
                ? "社区根基尚弱，政治压力已到来。"
                : "信任仍在积累，关注尚未退场。",
          );
          expect(monitoring.attributes("data-level")).toBe(
            String(surveillance),
          );
          expect(reputation.attributes("data-level")).toBe(String(value));
        }
      }
      expect(
        app
          .get(".cal-scenarios")
          .findAll(".cal-state-summary, .cal-combination-reactions"),
      ).toHaveLength(0);
      await app.get('button[data-preset-mission="M31"]').trigger("click");
      expect(result.attributes("data-combined-surveillance")).toBe("1");
      expect(result.attributes("data-combined-reputation")).toBe("5");
      expect(result.get('[data-summary-metric="reputation"]').text()).toContain(
        "人民声望峰值",
      );
    } finally {
      app.unmount();
    }
  });

  it("stores exactly three shared scalar levels and enforces their minimums", () => {
    const initial = createActionDemoState();
    expect(initial).toEqual({ wanted: 0, surveillance: 1, reputation: 1 });
    for (const id of ["surveillance", "reputation"] as const)
      expect(currentActionLevel(setActionLevel(initial, id, 0), id)).toBe(1);
    expect(setActionLevel(initial, "reputation", 4)).toEqual({
      wanted: 0,
      surveillance: 1,
      reputation: 4,
    });
  });

  it("ends pursuit without erasing monitoring or reputation or mutating the input", () => {
    const original = { wanted: 5, surveillance: 4, reputation: 3 };
    expect(stopImmediatePursuit(original)).toEqual({
      wanted: 0,
      surveillance: 4,
      reputation: 3,
    });
    expect(original.wanted).toBe(5);
  });

  it("loads a two-value preset without changing wanted stars", () => {
    const initial = { wanted: 3, surveillance: 1, reputation: 1 };
    const next = applyActionScenario(initial, "public-service");
    const example = coreActionLevels.scenarios.find(
      (item) => item.id === "public-service",
    )!;
    expect(next).toEqual({ wanted: 3, ...example.values });
    expect(initial).toEqual({ wanted: 3, surveillance: 1, reputation: 1 });
    expect(setActionLevel(next, "surveillance", 5).reputation).toBe(
      next.reputation,
    );
  });
});
