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
  it("exposes both increase and decrease guides in the relevant cards by default", async () => {
    const app = mount(ActionResourceLevels);
    try {
      for (const metric of ["surveillance", "reputation"]) {
        const card = app.get(`[data-core-metric="${metric}"]`);
        const guide = card.get(`[data-level-change-guide="${metric}"]`);
        expect(guide.element).toHaveProperty("open", true);
        const source = coreActionLevels.systems.find(
          (system) => system.id === metric,
        )!.changeGuide!;
        for (const direction of ["increase", "decrease"] as const) {
          const section = guide.get(`[data-change-direction="${direction}"]`);
          expect(section.isVisible()).toBe(true);
          for (const entry of source[direction])
            expect(section.text()).toContain(entry.description);
        }
        await guide.get("summary").trigger("click");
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
      expect(app.get(".cal-reputation-pressure").text()).toContain(
        level.monitoringImpact,
      );
      const expected = coreActionLevels.reputationResponses.find(
        (item) => item.value === 4,
      )!;
      const reactions = app.get(".cal-reputation-responses");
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
