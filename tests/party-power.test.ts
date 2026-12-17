import { afterEach, describe, expect, it } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import PartyPowerLab from "../src/components/PartyPowerLab.vue";
import { getPowerSnapshot, powerStages } from "../src/data/party-power";
import { characterById, missionById } from "../src/data/archive";

let wrapper: VueWrapper | undefined;
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});
function open() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/:pathMatch(.*)*", component: { template: "<div />" } }],
  });
  wrapper = mount(PartyPowerLab, { global: { plugins: [router] } });
  return wrapper;
}

describe("party power narrative snapshots", () => {
  it("preserves distinct responsibility, disaster and succession boundaries", () => {
    const after = getPowerSnapshot("blackwood", "after");
    expect(after.leader).toContain("Robert仍");
    const franklin = after.actors.find((actor) => actor.characterId === "C03")!;
    expect(franklin.presence).toBe("active");
    expect(franklin.status).toContain("仍存活");
    expect(franklin.explanation).toContain("之后的M38");
    const ed = after.actors.find((actor) => actor.characterId === "C04")!;
    expect(ed.status).toContain("流亡古巴");
    expect(ed.influence.operations).toBe(0);
    expect(after.actors.find((a) => a.characterId === "C10")!.status).toContain(
      "领导三角",
    );
    expect(after.actors.find((a) => a.characterId === "C05")!.status).toContain(
      "接手地下势力",
    );
    expect(getPowerSnapshot("dark").leader).toContain("M42");
    expect(
      getPowerSnapshot("return").actors.find(
        (actor) => actor.characterId === "C02",
      )!.explanation,
    ).toContain("直到M64");
    const last = getPowerSnapshot("last");
    expect(last.leader).toContain("M61");
    expect(
      last.actors.find((actor) => actor.characterId === "C01")!.presence,
    ).toBe("lost");
    expect(
      last.actors.find((actor) => actor.characterId === "C02")!.presence,
    ).toBe("active");
    expect(
      last.actors.find((actor) => actor.characterId === "C04")!.status,
    ).toContain("未恢复");
    expect(last.hubNote).toContain("UPF");
    const dissolved = getPowerSnapshot("dissolved");
    expect(
      dissolved.actors.every((actor) => actor.influence.administration === 0),
    ).toBe(true);
    expect(dissolved.leader).toContain("没有统一PLP继任者");
    for (const stage of powerStages) {
      const snapshot = getPowerSnapshot(stage.id);
      expect(snapshot.actors.map((actor) => actor.characterId)).toEqual([
        "C01",
        "C02",
        "C03",
        "C04",
        "C10",
        "C05",
      ]);
      for (const actor of snapshot.actors) {
        expect(characterById(actor.characterId)?.role).toBeTruthy();
        expect(actor.missionIds.every((id) => missionById(id))).toBe(true);
      }
    }
  });
  it("compares Blackwood before and after, then reads each actor's source of power", async () => {
    const app = open();
    await app.findAll(".power-stage-controls button")[2]!.trigger("click");
    expect(app.find(".power-stage-intro").text()).toContain(
      "Franklin此时仍存活",
    );
    await app.findAll(".power-disaster-controls button")[0]!.trigger("click");
    expect(app.find(".power-event-hub").text()).toContain("合作经济形成支点");
    await app.findAll(".power-disaster-controls button")[1]!.trigger("click");
    expect(app.find(".power-event-hub").text()).toContain("遭到重创");
    await app
      .find('.power-actor-controls button[data-character="C03"]')
      .trigger("click");
    expect(app.find("#power-actor-detail").text()).toContain("之后的M38");
    expect(app.findAll(".power-impact-grid article")).toHaveLength(3);
    expect(app.find("#power-actor-detail").text()).toContain("不是历史统计");
    expect(app.find(".power-diagram-description").text()).toContain(
      "不是行政隶属关系",
    );
    await app
      .findAll(".power-stage-controls button")
      .find((button) => button.text() === "Trey死后")!
      .trigger("click");
    expect(app.find(".power-stage-intro").text()).toContain("M61");
    expect(
      app
        .find('.power-actor-controls [data-character="C01"]')
        .attributes("data-presence"),
    ).toBe("lost");
    expect(app.find(".power-event-hub").text()).toContain("Simone");
    await app
      .findAll(".power-stage-controls button")
      .find((button) => button.text() === "组织覆灭")!
      .trigger("click");
    expect(app.find(".power-stage-intro").text()).toContain(
      "没有统一PLP继任者",
    );
    expect(app.find(".power-event-hub").text()).toContain("不代表仍有现任中央");
  });
});
