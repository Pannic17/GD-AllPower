import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ActionResourceLevels from "../src/components/ActionResourceLevels.vue";
import {
  applyActionScenario,
  createActionDemoState,
  currentActionLevel,
  setActionLevel,
  stopImmediatePursuit,
} from "../src/data/core-action-levels";

describe("action resource feedback and local reputation", () => {
  it("explains selected levels and retains each scope when using the interactive controls", async () => {
    const app = mount(ActionResourceLevels);
    const card = (id: string) => app.get(`[data-core-metric="${id}"]`);
    try {
      await card("wanted").findAll(".cal-step")[4]!.trigger("click");
      await card("surveillance").findAll(".cal-step")[3]!.trigger("click");
      expect(app.get("#core-current-level").text()).toContain("渗透风险");
      await card("reputation").findAll(".cal-step")[4]!.trigger("click");
      await app.get("#core-reputation-subject").setValue("plp");
      expect(card("reputation").attributes("data-level")).toBe("2");
      await card("reputation").findAll(".cal-step")[0]!.trigger("click");
      await app.get("#core-reputation-subject").setValue("simone");
      expect(card("reputation").attributes("data-level")).toBe("5");
      await card("wanted").findAll(".cal-step")[0]!.trigger("click");
      expect(card("surveillance").attributes("data-level")).toBe("4");
      expect(card("reputation").attributes("data-level")).toBe("5");
      expect(app.get(".cal-wanted-detail").text()).toContain("极轻微");
      await app.get(".cal-stop").trigger("click");
      expect(card("wanted").attributes("data-level")).toBe("0");
      expect(card("surveillance").attributes("data-level")).toBe("4");
      expect(card("reputation").attributes("data-level")).toBe("5");
      expect(app.get("#core-action-levels").text()).toContain("不留犯罪记录");
    } finally {
      app.unmount();
    }
  });
  it("clears pursuit without creating a criminal record and retains monitoring and trust", () => {
    const original = setActionLevel(
      { ...createActionDemoState(), wanted: 5, surveillance: 4 },
      "reputation",
      4,
    );
    const next = stopImmediatePursuit(original);
    expect(next.wanted).toBe(0);
    expect(next.surveillance).toBe(4);
    expect(currentActionLevel(next, "reputation")).toBe(4);
    expect(next).not.toHaveProperty("activeCase");
    expect(original.wanted).toBe(5);
  });
  it("never changes selected monitoring or local reputation when wanted stars are previewed", () => {
    let state = setActionLevel(
      { ...createActionDemoState(), surveillance: 4 },
      "reputation",
      3,
    );
    for (const stars of [1, 2, 3, 4, 5, 0, 4, 4]) {
      state = setActionLevel(state, "wanted", stars);
      expect(state.wanted).toBe(stars);
      expect(state.surveillance).toBe(4);
      expect(currentActionLevel(state, "reputation")).toBe(3);
    }
  });
  it("keeps every district, group and evaluation subject independent", () => {
    const simone = setActionLevel(createActionDemoState(), "reputation", 5);
    for (const alternate of [
      { district: "D02" },
      { group: "workers" },
      { subject: "plp" },
    ]) {
      const other = { ...simone, ...alternate };
      expect(currentActionLevel(other, "reputation")).toBe(2);
      const updated = setActionLevel(other, "reputation", 1);
      expect(currentActionLevel(updated, "reputation")).toBe(1);
      expect(
        currentActionLevel(
          {
            ...updated,
            district: simone.district,
            group: simone.group,
            subject: simone.subject,
          },
          "reputation",
        ),
      ).toBe(5);
    }
  });
  it("loads monitoring and trust combinations without changing the selected wanted stars", () => {
    const initial = { ...createActionDemoState(), wanted: 3 };
    const next = applyActionScenario(initial, "public-service");
    expect(next.wanted).toBe(3);
    expect(next.surveillance).toBe(4);
    expect(currentActionLevel(next, "reputation")).toBe(4);
    const changed = setActionLevel(next, "surveillance", 5);
    expect(changed.wanted).toBe(3);
    expect(currentActionLevel(changed, "reputation")).toBe(4);
  });
});
