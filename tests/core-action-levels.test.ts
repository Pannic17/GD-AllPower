import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ActionResourceLevels from "../src/components/ActionResourceLevels.vue";
import {
  coreActionLevels,
  REPUTATION_AUDIENCE_IDS,
  applyActionScenario,
  createActionDemoState,
  currentActionLevel,
  setActionLevel,
  stopImmediatePursuit,
} from "../src/data/core-action-levels";

describe("shared monitoring and four visible reputations", () => {
  it("places the presets immediately below both panels and loads the confirmed post-bombing snapshot", async () => {
    const app = mount(ActionResourceLevels);
    try {
      const panels = app.get(".cal-indicator-panels").element;
      expect(panels.nextElementSibling).toBe(app.get(".cal-scenarios").element);
      expect(app.find("fieldset").exists()).toBe(false);
      const wanted = app.get('[data-core-metric="wanted"]');
      await wanted.findAll(".cal-step")[2]!.trigger("click");
      await app.get('[data-preset-mission="M31"]').trigger("click");
      expect(wanted.attributes("data-level")).toBe("3");
      expect(
        app.get('[data-core-metric="surveillance"]').attributes("data-level"),
      ).toBe("1");
      for (const card of app.findAll(".cal-reputation-card"))
        expect(card.attributes("data-level")).toBe("5");
      expect(app.get(".cal-scenarios").text()).toContain("M31");
    } finally {
      app.unmount();
    }
  });
  it("shows every audience together without location or subject selectors", async () => {
    const app = mount(ActionResourceLevels);
    try {
      expect(app.findAll("select")).toHaveLength(0);
      expect(app.find(".cal-zero").exists()).toBe(false);
      const cards = app.findAll(
        '[data-core-metric="reputation"][data-reputation-audience]',
      );
      expect(
        cards.map((card) => card.attributes("data-reputation-audience")),
      ).toEqual([...REPUTATION_AUDIENCE_IDS]);
      for (const [index, card] of cards.entries()) {
        expect(card.isVisible()).toBe(true);
        expect(card.text()).toContain(
          coreActionLevels.reputationAudiences[index]!.title,
        );
        expect(card.findAll(".cal-step")).toHaveLength(5);
        expect(card.attributes("data-level")).toBe("1");
      }
      const star = app
        .get('[data-core-metric="wanted"]')
        .findAll(".cal-step")[3]!;
      await star.trigger("click");
      expect(
        app.get('[data-core-metric="wanted"]').attributes("data-level"),
      ).toBe("4");
      await star.trigger("click");
      expect(
        app.get('[data-core-metric="wanted"]').attributes("data-level"),
      ).toBe("0");
    } finally {
      app.unmount();
    }
  });

  it("keeps each reputation independent and repeat selections at the chosen level", async () => {
    const app = mount(ActionResourceLevels);
    const card = (id: string) =>
      app.get(
        `[data-reputation-audience="${id}"][data-core-metric="reputation"]`,
      );
    try {
      const choice = card("community").findAll(".cal-step")[3]!;
      await choice.trigger("click");
      await choice.trigger("click");
      expect(card("community").attributes("data-level")).toBe("4");
      expect(card("government-business").attributes("data-level")).toBe("1");
      await card("fbi-police").findAll(".cal-step")[4]!.trigger("click");
      const monitoring = app.get('[data-core-metric="surveillance"]');
      await monitoring.findAll(".cal-step")[4]!.trigger("click");
      const reactions = coreActionLevels.monitoringResponses.find(
        (item) => item.value === 5,
      )!;
      expect(app.text()).toContain(reactions.governmentBusiness);
      expect(app.text()).toContain(reactions.fbiPolice);
      expect(card("fbi-police").attributes("data-level")).toBe("5");
      expect(card("community").attributes("data-level")).toBe("4");
      expect(card("alliance-education").attributes("data-level")).toBe("1");
      const wanted = app.get('[data-core-metric="wanted"]');
      await wanted.findAll(".cal-step")[1]!.trigger("click");
      await wanted.findAll(".cal-step")[1]!.trigger("click");
      expect(wanted.attributes("data-level")).toBe("0");
      expect(monitoring.attributes("data-level")).toBe("5");
      expect(card("community").attributes("data-level")).toBe("4");
      expect(card("fbi-police").attributes("data-level")).toBe("5");
    } finally {
      app.unmount();
    }
  });

  it("uses one shared status per audience with a minimum of one", () => {
    const initial = createActionDemoState();
    expect(initial).not.toHaveProperty("subject");
    expect(initial).not.toHaveProperty("district");
    expect(initial).not.toHaveProperty("group");
    expect(currentActionLevel(initial, "surveillance")).toBe(1);
    for (const audience of REPUTATION_AUDIENCE_IDS) {
      expect(currentActionLevel(initial, "reputation", audience)).toBe(1);
      expect(
        currentActionLevel(
          setActionLevel(initial, "reputation", 0, audience),
          "reputation",
          audience,
        ),
      ).toBe(1);
    }
    expect(
      currentActionLevel(
        setActionLevel(initial, "surveillance", 0),
        "surveillance",
      ),
    ).toBe(1);
  });

  it("preserves all four attitudes and monitoring when pursuit ends", () => {
    let original = { ...createActionDemoState(), wanted: 5, surveillance: 4 };
    original = setActionLevel(original, "reputation", 5, "community");
    original = setActionLevel(original, "reputation", 2, "government-business");
    const next = stopImmediatePursuit(original);
    expect(next.wanted).toBe(0);
    expect(next.surveillance).toBe(4);
    expect(next.reputations).toEqual(original.reputations);
    expect(original.wanted).toBe(5);
    expect(next).not.toHaveProperty("activeCase");
  });

  it("loads a complete four-party reading example without changing wanted stars", () => {
    const initial = { ...createActionDemoState(), wanted: 3 };
    const next = applyActionScenario(initial, "public-service");
    const example = coreActionLevels.scenarios.find(
      (item) => item.id === "public-service",
    )!;
    expect(next.wanted).toBe(3);
    expect(next.surveillance).toBe(example.values.surveillance);
    expect(next.reputations).toEqual(example.values.reputations);
    expect(next.reputations).not.toBe(example.values.reputations);
    expect(initial.reputations).toEqual({
      community: 1,
      "alliance-education": 1,
      "government-business": 1,
      "fbi-police": 1,
    });
    const changed = setActionLevel(next, "surveillance", 5);
    expect(changed.reputations).toEqual(next.reputations);
  });
});
