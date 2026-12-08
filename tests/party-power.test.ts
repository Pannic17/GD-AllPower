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
    expect(franklin.explanation).toContain("之后的M34");
    const ed = after.actors.find((actor) => actor.characterId === "C04")!;
    expect(ed.status).toContain("相对");
    expect(ed.explanation).toContain("不证明其犯罪收入绝对增加");
    expect(ed.explanation).toContain("不表示他在M31已经接任");
    expect(getPowerSnapshot("dark").leader).toContain("M38");
    expect(
      getPowerSnapshot("return").actors.find(
        (actor) => actor.characterId === "C02",
      )!.explanation,
    ).toContain("直到M60");
    for (const stage of powerStages) {
      const snapshot = getPowerSnapshot(stage.id);
      expect(snapshot.actors.map((actor) => actor.characterId)).toEqual([
        "C01",
        "C02",
        "C03",
        "C04",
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
    expect(app.find("#power-actor-detail").text()).toContain("之后的M34");
    expect(app.findAll(".power-impact-grid article")).toHaveLength(3);
    expect(app.find("#power-actor-detail").text()).toContain("不是历史统计");
    expect(app.find(".power-diagram-description").text()).toContain(
      "不是行政隶属关系",
    );
  });
});
