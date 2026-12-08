import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import { createArchiveRouter } from "../src/router";
import PartyVoteLab from "../src/components/PartyVoteLab.vue";
import {
  municipalInputs,
  partyVotes,
  simulateCityElection,
  simulatePartyVote,
  summarizeVotes,
  type PartyVoteChoice,
} from "../src/data/party-votes";

let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe("party and municipal vote illustrations", () => {
  it("keeps the fixed congress outcome while each choice expresses a different political relationship", () => {
    const results = partyVotes.party.options.map((option) =>
      simulatePartyVote(option.id as PartyVoteChoice),
    );
    for (const result of results) {
      expect(result.winner).toBe("trey");
      expect(result.robertRemainsInCity).toBe(true);
      expect(
        Object.values(result.votes).reduce((total, value) => total + value, 0),
      ).toBe(100);
      expect(result.votes.trey).toBeGreaterThan(50);
    }
    expect(new Set(results.map((result) => result.consequence)).size).toBe(3);
    expect(simulatePartyVote("robert").votes.robert).toBeGreaterThan(
      simulatePartyVote("trey").votes.robert,
    );
  });
  it("separates support from participation and makes both teaching scenarios reproducible without changing the party's fate", () => {
    const inactive = simulateCityElection({
      ...municipalInputs,
      mobilization: 0,
    });
    const mobilized = simulateCityElection({
      ...municipalInputs,
      mobilization: 100,
    });
    expect(mobilized.support).toBe(inactive.support);
    expect(mobilized.turnout).toBeGreaterThan(inactive.turnout);
    expect(mobilized.shares.upf).not.toBe(inactive.shares.upf);
    const [cooperation, isolation] = partyVotes.municipal.presets;
    const first = simulateCityElection(cooperation!.inputs);
    expect(first.shares.outcome).toBe("window");
    expect(simulateCityElection(isolation!.inputs).shares.outcome).toBe(
      "no-majority",
    );
    expect(simulateCityElection(cooperation!.inputs)).toEqual(first);
    expect(first.partyCollapses).toBe(true);
  });
  it("keeps percentages finite and complete at the corners and treats equal or absent votes as undecided", () => {
    for (const services of [0, 100])
      for (const coalition of [0, 100])
        for (const mobilization of [0, 100])
          for (const pressure of [0, 100]) {
            const result = simulateCityElection({
              services,
              coalition,
              mobilization,
              pressure,
            });
            expect(result.shares.upf + result.shares.other).toBe(100);
            for (const value of [
              result.shares.upf,
              result.shares.other,
              result.turnout,
              result.support,
            ]) {
              expect(Number.isFinite(value)).toBe(true);
              expect(value).toBeGreaterThanOrEqual(0);
              expect(value).toBeLessThanOrEqual(100);
            }
          }
    expect(summarizeVotes(20, 20)).toMatchObject({
      upf: 50,
      other: 50,
      outcome: "tied",
    });
    expect(summarizeVotes(0, 0)).toMatchObject({
      outcome: "tied",
      hasVotes: false,
    });
    expect(summarizeVotes(Number.NaN, Number.POSITIVE_INFINITY)).toMatchObject({
      upf: 50,
      other: 50,
      outcome: "tied",
    });
    expect(
      Number.isFinite(
        simulateCityElection({
          services: Number.NaN,
          coalition: -20,
          mobilization: 200,
          pressure: Number.POSITIVE_INFINITY,
        }).shares.upf,
      ),
    ).toBe(true);
  });
  it("judges narrow majorities from unrounded votes even when the displayed percentages appear tied", () => {
    const narrowWin = summarizeVotes(50.04, 49.96);
    const narrowLoss = summarizeVotes(49.96, 50.04);
    expect(narrowWin.outcome).toBe("window");
    expect(narrowLoss.outcome).toBe("no-majority");
    expect(narrowWin.upf).toBeCloseTo(50.04, 10);
    for (const result of [narrowWin, narrowLoss]) {
      expect(result.display).toEqual({ upf: 50, other: 50 });
      expect(result.roundedTie).toBe(true);
      expect(result.hasVotes).toBe(true);
    }
    expect(summarizeVotes(50, 50).roundedTie).toBe(false);
  });
  it("retains group precision until the final display and conserves the aggregate support and participation", () => {
    const result = simulateCityElection({
      services: 57.3,
      coalition: 48.2,
      mobilization: 33.1,
      pressure: 41.7,
    });
    expect(
      result.groups.some(
        (group) =>
          Math.abs(group.support - Number(group.support.toFixed(1))) > 0.000001,
      ),
    ).toBe(true);
    const weight = result.groups.reduce(
      (total, group) => total + group.weight,
      0,
    );
    expect(result.support * weight).toBeCloseTo(
      result.groups.reduce(
        (total, group) => total + group.support * group.weight,
        0,
      ),
      10,
    );
    expect(result.turnout * weight).toBeCloseTo(
      result.groups.reduce((total, group) => total + group.participated, 0) *
        100,
      10,
    );
    expect(result.shares.display.upf + result.shares.display.other).toBe(100);
  });
  it("switches modes, responds to input and resets conditions while keeping the fictional limits readable", async () => {
    const router = createArchiveRouter(createMemoryHistory());
    await router.push("/parties");
    await router.isReady();
    wrapper = mount(PartyVoteLab, {
      global: { plugins: [router] },
      attachTo: document.body,
    });
    await flushPromises();
    expect(wrapper.find("#party-votes").exists()).toBe(true);
    await wrapper.find('input[value="trey"]').setValue();
    expect(wrapper.find(".party-vote-outcome").text()).toContain(
      "Trey路线获得通过",
    );
    await wrapper.findAll(".party-vote-modes button")[1]!.trigger("click");
    const initial = wrapper.find(".party-vote-key-results").text();
    await wrapper.findAll(".party-vote-presets button")[0]!.trigger("click");
    expect(wrapper.find(".party-vote-outcome").text()).toContain(
      "市政治理的窗口",
    );
    expect(wrapper.find(".party-vote-key-results").text()).not.toBe(initial);
    await wrapper.find("#city-vote-mobilization").setValue(0);
    expect(
      wrapper
        .find('.party-vote-slider output[for="city-vote-mobilization"]')
        .text(),
    ).toBe("0/100");
    await wrapper
      .find(".party-vote-presets .party-vote-reset")
      .trigger("click");
    expect(wrapper.find(".party-vote-key-results").text()).toBe(initial);
    expect(wrapper.find(".party-vote-route-boundary").text()).toContain(
      "Route IV",
    );
    expect(wrapper.find(".party-vote-aftermath").text()).toContain(
      "统一黑豹解放党覆灭",
    );
    expect(wrapper.find(".party-vote-note").text()).toContain("不是历史统计");
    await wrapper.findAll(".party-vote-modes button")[0]!.trigger("click");
    expect(
      (wrapper.find('input[value="trey"]').element as HTMLInputElement).checked,
    ).toBe(true);
  });
});
