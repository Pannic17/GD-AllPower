import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import MoneySystem from "../src/components/MoneySystem.vue";

describe("money system teaching interaction", () => {
  it("keeps earnings personal until a chosen transfer satisfies the illustrative organization target", async () => {
    const app = mount(MoneySystem);
    try {
      const personal = app.get('[data-money-balance="personal"]');
      const organization = app.get('[data-money-balance="organization"]');
      expect(app.findAll("[data-money-account]")).toHaveLength(2);
      expect(app.findAll("[data-money-balance]")).toHaveLength(2);
      expect(personal.attributes("data-value")).toBe("1200");
      expect(organization.attributes("data-value")).toBe("0");
      expect(
        app.get(".money-funding-status").attributes("data-funding-ready"),
      ).toBe("false");
      await app.get('[data-money-action="earn"]').trigger("click");
      expect(personal.attributes("data-value")).toBe("1400");
      expect(organization.attributes("data-value")).toBe("0");
      await app.get("#money-transfer-amount").setValue("400");
      await app.get("form").trigger("submit");
      expect(personal.attributes("data-value")).toBe("1000");
      expect(organization.attributes("data-value")).toBe("400");
      expect(app.get(".money-funding-status").text()).toContain("$200");
      await app.get("#money-transfer-amount").setValue("200");
      await app.get("form").trigger("submit");
      expect(personal.attributes("data-value")).toBe("800");
      expect(organization.attributes("data-value")).toBe("600");
      expect(
        app.get(".money-funding-status").attributes("data-funding-ready"),
      ).toBe("true");
      await app.get('[data-money-action="reset"]').trigger("click");
      expect(personal.attributes("data-value")).toBe("1200");
      expect(organization.attributes("data-value")).toBe("0");
      expect(app.get(".money-demo-note").text()).toContain("不对应正式任务");
    } finally {
      app.unmount();
    }
  });
});
