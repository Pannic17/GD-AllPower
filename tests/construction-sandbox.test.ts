import { describe, expect, it } from "vitest";
import {
  CONSTRUCTION_BUDGET,
  createConstructionState,
  transferConstructionFunds,
  spendPersonalFunds,
  investInProject,
  readProjectFunding,
  readConstructionTotals,
  constructionProjects,
} from "../src/data/construction-sandbox";

const frozen = () => {
  const state = createConstructionState();
  Object.freeze(state.invested);
  return Object.freeze(state);
};

describe("finite construction sandbox", () => {
  it("starts a fresh limited personal budget without a third wallet or inherited project spending", () => {
    const first = createConstructionState();
    first.invested.clinic = 100;
    const next = createConstructionState();
    expect(next).toEqual({
      personal: CONSTRUCTION_BUDGET,
      organization: 0,
      invested: { clinic: 0, kitchen: 0, housing: 0 },
      personalSpent: 0,
    });
    expect(readConstructionTotals(next).total).toBe(CONSTRUCTION_BUDGET);
    expect(constructionProjects).toHaveLength(3);
    expect(
      constructionProjects.every((project) => project.stages.length === 3),
    ).toBe(true);
  });

  it("requires an explicit organization transfer before investment and preserves the input", () => {
    const initial = frozen();
    expect(investInProject(initial, "clinic", 100)).toMatchObject({
      state: initial,
      ok: false,
    });
    const transferred = transferConstructionFunds(initial, 3000);
    expect(transferred.ok).toBe(true);
    expect(transferred.state).toMatchObject({
      personal: CONSTRUCTION_BUDGET - 3000,
      organization: 3000,
    });
    expect(initial.personal).toBe(CONSTRUCTION_BUDGET);
    expect(readConstructionTotals(transferred.state).total).toBe(
      CONSTRUCTION_BUDGET,
    );
  });

  it("deducts partial investment and changes the image stage only when its threshold is reached", () => {
    const funded = transferConstructionFunds(frozen(), 5000).state;
    Object.freeze(funded.invested);
    Object.freeze(funded);
    const partial = investInProject(funded, "clinic", 1000).state;
    expect(partial.organization).toBe(4000);
    expect(readProjectFunding(partial, "clinic")).toMatchObject({
      invested: 1000,
      stageIndex: 0,
      remainingToNext: 800,
    });
    expect(funded.invested.clinic).toBe(0);
    const clinic = investInProject(partial, "clinic", 800).state;
    expect(readProjectFunding(clinic, "clinic")).toMatchObject({
      stageIndex: 1,
      invested: 1800,
      remainingToNext: 2400,
    });
    expect(readProjectFunding(clinic, "clinic").stage.image).toBe(
      "gameplay/construction/clinic-1.webp",
    );
    const center = investInProject(clinic, "clinic", 2400).state;
    expect(readProjectFunding(center, "clinic")).toMatchObject({
      stageIndex: 2,
      invested: 4200,
      complete: true,
      nextStage: null,
      remainingToNext: 0,
      remainingToMax: 0,
      progress: 100,
    });
    expect(readProjectFunding(center, "clinic").stage.image).toBe(
      "gameplay/construction/clinic-2.webp",
    );
    expect(center.organization).toBe(800);
    expect(readConstructionTotals(center).total).toBe(CONSTRUCTION_BUDGET);
  });

  it("does not charge a completed project or silently truncate excessive investments", () => {
    const funded = transferConstructionFunds(frozen(), 5000).state;
    const excessive = investInProject(funded, "clinic", 4201);
    expect(excessive.ok).toBe(false);
    expect(excessive.state).toBe(funded);
    const complete = investInProject(funded, "clinic", 4200).state;
    const extra = investInProject(complete, "clinic", 100);
    expect(extra.ok).toBe(false);
    expect(extra.state).toBe(complete);
  });

  it("does not show full progress before the final construction threshold", () => {
    const funded = transferConstructionFunds(frozen(), 5000).state;
    const almost = investInProject(funded, "clinic", 4199).state;
    expect(readProjectFunding(almost, "clinic")).toMatchObject({
      stageIndex: 1,
      progress: 99,
      remainingToNext: 1,
      complete: false,
    });
    const finished = investInProject(almost, "clinic", 1).state;
    expect(readProjectFunding(finished, "clinic")).toMatchObject({
      stageIndex: 2,
      progress: 100,
      complete: true,
    });
  });

  it("rejects insufficient organization cash even when the personal balance is sufficient", () => {
    const funded = transferConstructionFunds(frozen(), 100).state;
    const result = investInProject(funded, "kitchen", 900);
    expect(result.ok).toBe(false);
    expect(result.state).toBe(funded);
    expect(funded.personal).toBe(CONSTRUCTION_BUDGET - 100);
  });

  it.each([0, -1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid action amount %s without altering balances",
    (amount) => {
      const initial = frozen();
      for (const result of [
        transferConstructionFunds(initial, amount),
        spendPersonalFunds(initial, amount),
        investInProject(initial, "clinic", amount),
      ]) {
        expect(result.ok).toBe(false);
        expect(result.state).toBe(initial);
      }
    },
  );

  it.each(["__proto__", "constructor", "toString", "missing"])(
    "rejects unknown project %s without property injection",
    (id) => {
      const funded = transferConstructionFunds(frozen(), 1000).state;
      const result = investInProject(funded, id, 100);
      expect(result.ok).toBe(false);
      expect(result.state).toBe(funded);
      expect(Object.keys(funded.invested).sort()).toEqual([
        "clinic",
        "housing",
        "kitchen",
      ]);
      expect(() => readProjectFunding(funded, id)).toThrow(RangeError);
    },
  );

  it("spends only personal money for personal needs and keeps the entire budget conserved across projects", () => {
    let state = spendPersonalFunds(frozen()).state;
    expect(state).toMatchObject({
      personal: CONSTRUCTION_BUDGET - 300,
      organization: 0,
      personalSpent: 300,
    });
    state = transferConstructionFunds(state, 5000).state;
    state = investInProject(state, "clinic", 1800).state;
    state = investInProject(state, "kitchen", 900).state;
    state = investInProject(state, "housing", 1200).state;
    expect(state).toMatchObject({
      personal: CONSTRUCTION_BUDGET - 5300,
      organization: 1100,
      personalSpent: 300,
    });
    expect(readConstructionTotals(state)).toEqual({
      available: CONSTRUCTION_BUDGET - 4200,
      invested: 3900,
      personalSpent: 300,
      total: CONSTRUCTION_BUDGET,
    });
    const rejected = spendPersonalFunds(state, state.personal + 1);
    expect(rejected.ok).toBe(false);
    expect(rejected.state).toBe(state);
  });

  it("does not exceed the finite budget and rejects corrupted or unaccounted-for states", () => {
    const initial = frozen();
    expect(transferConstructionFunds(initial, CONSTRUCTION_BUDGET + 1).ok).toBe(
      false,
    );
    const corrupted = { ...initial, personal: CONSTRUCTION_BUDGET + 1 };
    expect(investInProject(corrupted, "clinic", 100).ok).toBe(false);
    expect(() => readConstructionTotals(corrupted)).toThrow(RangeError);
  });
});
