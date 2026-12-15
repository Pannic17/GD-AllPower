import { describe, expect, it } from "vitest";
import { mount, RouterLinkStub } from "@vue/test-utils";
import { CONSTRUCTION_BUDGET } from "../src/data/construction-sandbox";
import MoneySystem from "../src/components/MoneySystem.vue";

describe("finite construction budget interaction", () => {
  it("deducts actual organization funds, changes the building image, and preserves each project", async () => {
    const app = mount(MoneySystem, {
      global: { stubs: { RouterLink: RouterLinkStub } },
    });
    try {
      const personal = app.get('[data-money-balance="personal"]');
      const organization = app.get('[data-money-balance="organization"]');
      const project = () => app.get("#construction-current-project");
      const image = () =>
        app.get(".construction-stage-image.is-current").attributes("src");
      expect(app.findAll("[data-money-account]")).toHaveLength(2);
      expect(app.findAll("[data-money-balance]")).toHaveLength(2);
      expect(app.find('[data-money-action="earn"]').exists()).toBe(false);
      expect(personal.attributes("data-value")).toBe(
        String(CONSTRUCTION_BUDGET),
      );
      expect(organization.attributes("data-value")).toBe("0");
      expect(image()).toContain("clinic-0.webp");
      await app.get("#construction-transfer-amount").setValue("5000");
      await app.get(".construction-transfer").trigger("submit");
      expect(personal.attributes("data-value")).toBe(
        String(CONSTRUCTION_BUDGET - 5000),
      );
      expect(organization.attributes("data-value")).toBe("5000");
      await app.get('[data-construction-action="build-next"]').trigger("click");
      expect(organization.attributes("data-value")).toBe("3200");
      expect(project().attributes("data-current-stage")).toBe("1");
      expect(image()).toContain("clinic-1.webp");
      await app.get('[data-construction-action="build-next"]').trigger("click");
      expect(organization.attributes("data-value")).toBe("800");
      expect(project().attributes("data-current-stage")).toBe("2");
      expect(image()).toContain("clinic-2.webp");
      expect(
        app
          .get('[data-construction-action="build-next"]')
          .attributes("disabled"),
      ).toBeDefined();

      await app.get('[data-construction-project="kitchen"]').trigger("click");
      expect(project().attributes("data-current-stage")).toBe("0");
      expect(
        app.find(".construction-project-panel .construction-feedback").exists(),
      ).toBe(false);
      expect(
        app
          .get('[data-construction-action="build-next"]')
          .attributes("disabled"),
      ).toBeDefined();
      await app.get("#construction-investment-amount").setValue("500");
      await app.get(".construction-investment").trigger("submit");
      expect(organization.attributes("data-value")).toBe("300");
      expect(project().attributes("data-current-stage")).toBe("0");
      expect(image()).toContain("kitchen-0.webp");
      expect(app.get(".construction-progress-note").text()).toContain("$500");

      await app.get('[data-construction-action="consume"]').trigger("click");
      expect(personal.attributes("data-value")).toBe(
        String(CONSTRUCTION_BUDGET - 5300),
      );
      expect(organization.attributes("data-value")).toBe("300");
      await app.get('[data-construction-project="clinic"]').trigger("click");
      expect(project().attributes("data-current-stage")).toBe("2");
      expect(image()).toContain("clinic-2.webp");
      await app.get('[data-construction-action="reset"]').trigger("click");
      expect(personal.attributes("data-value")).toBe(
        String(CONSTRUCTION_BUDGET),
      );
      expect(organization.attributes("data-value")).toBe("0");
      expect(project().attributes("data-current-stage")).toBe("0");
      expect(app.get(".construction-boundary").text()).toContain(
        "不是正式游戏价格",
      );
    } finally {
      app.unmount();
    }
  });

  it("rejects overdrawn investments without changing balances or the scene", async () => {
    const app = mount(MoneySystem, {
      global: { stubs: { RouterLink: RouterLinkStub } },
    });
    try {
      await app.get("#construction-transfer-amount").setValue("1000");
      await app.get(".construction-transfer").trigger("submit");
      await app.get("#construction-investment-amount").setValue("1001");
      await app.get(".construction-investment").trigger("submit");
      expect(
        app.get('[data-money-balance="personal"]').attributes("data-value"),
      ).toBe(String(CONSTRUCTION_BUDGET - 1000));
      expect(
        app.get('[data-money-balance="organization"]').attributes("data-value"),
      ).toBe("1000");
      expect(
        app
          .get("#construction-current-project")
          .attributes("data-current-stage"),
      ).toBe("0");
      expect(
        app.get(".construction-project-panel .construction-feedback").text(),
      ).toContain("不足");
    } finally {
      app.unmount();
    }
  });
});
