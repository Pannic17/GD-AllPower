import { describe, expect, it } from "vitest";
import {
  MONEY_DEMO,
  createMoneyDemoState,
  earnPersonalIncome,
  readStoryFunding,
  transferToOrganization,
} from "../src/data/money-system";

describe("personal income and voluntary organization funding", () => {
  it("creates separate fresh balances using only the two confirmed funds", () => {
    const first = createMoneyDemoState();
    const second = createMoneyDemoState();
    expect(first).toEqual({ personal: 1200, organization: 0 });
    expect(Object.keys(first).sort()).toEqual(["organization", "personal"]);
    first.personal = 0;
    expect(second).toEqual(MONEY_DEMO.initial);
    expect(MONEY_DEMO.initial.personal).toBe(1200);
  });

  it("puts earned income into personal funds without changing the organization", () => {
    const initial = Object.freeze({ personal: 100, organization: 350 });
    const result = earnPersonalIncome(initial, 200);
    expect(result.ok).toBe(true);
    expect(result.state).toEqual({ personal: 300, organization: 350 });
    expect(result.state).not.toBe(initial);
    expect(initial).toEqual({ personal: 100, organization: 350 });
  });

  it("moves a freely chosen amount while conserving the total and original state", () => {
    const initial = Object.freeze({ personal: 1200, organization: 100 });
    const result = transferToOrganization(initial, 375);
    expect(result.ok).toBe(true);
    expect(result.state).toEqual({ personal: 825, organization: 475 });
    expect(result.state.personal + result.state.organization).toBe(
      initial.personal + initial.organization,
    );
    expect(initial).toEqual({ personal: 1200, organization: 100 });
  });

  it("requires organization funds even when personal funds can cover the story target", () => {
    const initial = createMoneyDemoState();
    expect(readStoryFunding(initial, 600)).toEqual({
      target: 600,
      available: 0,
      shortfall: 600,
      ready: false,
    });
    const transfer = transferToOrganization(initial, 600);
    expect(readStoryFunding(transfer.state, 600)).toEqual({
      target: 600,
      available: 600,
      shortfall: 0,
      ready: true,
    });
    expect(initial).toEqual(MONEY_DEMO.initial);
  });

  it("reports the remaining gap and a surplus without moving money", () => {
    const partial = Object.freeze({ personal: 1000, organization: 200 });
    expect(readStoryFunding(partial, 600).shortfall).toBe(400);
    expect(readStoryFunding(partial, 600).ready).toBe(false);
    expect(partial.organization).toBe(200);
    expect(readStoryFunding({ personal: 0, organization: 800 }, 600)).toEqual({
      target: 600,
      available: 800,
      shortfall: 0,
      ready: true,
    });
  });

  it.each([0, -1, 1.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects an invalid income or transfer amount (%s) without changing balances",
    (amount) => {
      const initial = Object.freeze(createMoneyDemoState());
      for (const operation of [earnPersonalIncome, transferToOrganization]) {
        const result = operation(initial, amount);
        expect(result.ok).toBe(false);
        expect(result.state).toBe(initial);
        expect(result.message.length).toBeGreaterThan(0);
      }
      expect(initial).toEqual(MONEY_DEMO.initial);
    },
  );

  it("rejects transfers above the personal balance without borrowing or changing funds", () => {
    const initial = Object.freeze(createMoneyDemoState());
    const result = transferToOrganization(initial, initial.personal + 1);
    expect(result.ok).toBe(false);
    expect(result.state).toBe(initial);
    expect(result.message).toContain("个人资金不足");
    expect(initial).toEqual(MONEY_DEMO.initial);
  });

  it("rejects balance overflow and malformed states rather than producing invalid money", () => {
    const personalLimit = Object.freeze({
      personal: Number.MAX_SAFE_INTEGER,
      organization: 0,
    });
    expect(earnPersonalIncome(personalLimit, 1)).toMatchObject({
      state: personalLimit,
      ok: false,
    });
    const organizationLimit = Object.freeze({
      personal: 1,
      organization: Number.MAX_SAFE_INTEGER,
    });
    expect(transferToOrganization(organizationLimit, 1)).toMatchObject({
      state: organizationLimit,
      ok: false,
    });
    const invalid = Object.freeze({ personal: -1, organization: 0 });
    expect(earnPersonalIncome(invalid, 1).ok).toBe(false);
    expect(transferToOrganization(invalid, 1).ok).toBe(false);
    expect(() => readStoryFunding(invalid, 600)).toThrow(RangeError);
  });

  it("reads zero or invalid targets without silently inventing a funding requirement", () => {
    const initial = Object.freeze(createMoneyDemoState());
    expect(readStoryFunding(initial, 0)).toEqual({
      target: 0,
      available: 0,
      shortfall: 0,
      ready: true,
    });
    for (const target of [-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])
      expect(() => readStoryFunding(initial, target)).toThrow(RangeError);
  });
});
