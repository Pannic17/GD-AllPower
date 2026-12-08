import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { archive, characterById, missionById } from "../src/data/archive";
import {
  coalition,
  coalitionArt,
  coalitionArtworks,
} from "../src/data/rainbow-coalition";
import { characterPath } from "../src/data/people";
import { party, partyArt } from "../src/data/parties";
import { useConceptGallery } from "../src/composables/useConceptGallery";

let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => {
  useConceptGallery().close();
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
});
async function open(path = "/rainbow-coalition") {
  const router = createArchiveRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, {
    global: { plugins: [router] },
    attachTo: document.body,
  });
  await flushPromises();
  return { app: wrapper, router };
}
const missionLabels = (view: VueWrapper | ReturnType<VueWrapper["find"]>) =>
  view.findAll(".linked").map((link) => link.text().split(" · ")[0]);

describe("rainbow coalition introduction", () => {
  it("moves the complete political field from the party page to the coalition without losing its references", async () => {
    const { app, router } = await open("/parties");
    expect(app.find("#companions").exists()).toBe(false);
    expect(app.find(".party-navigation").text()).not.toContain("联盟与党派");
    expect(app.find("main").text()).not.toContain(
      "ALLIANCES & THE WIDER POLITICAL FIELD",
    );

    await router.push("/rainbow-coalition#companions");
    await flushPromises();
    const field = app.find("#companions.coalition-political-field");
    expect(field.exists()).toBe(true);
    expect(field.find("h2").text()).toContain("联盟不是吞并");
    expect(field.find("h2").text()).toContain("合作也不是隶属");
    expect(field.find(".concept-image img").attributes("src")).toContain(
      partyArt("people-assembly").src,
    );
    expect(app.find(".coalition-navigation").text()).toContain("联盟与党派");
    const cards = field.findAll(".party-companions > article");
    expect(cards).toHaveLength(party.companions.length);
    for (const [index, organization] of party.companions.entries()) {
      const card = cards[index]!;
      expect(card.find("h3").text()).toContain(organization.name);
      expect(card.find("h3").text()).toContain(organization.english);
      for (const text of [
        organization.kind,
        organization.text,
        organization.extra,
        organization.status,
      ])
        expect(card.text()).toContain(text);
      expect(
        card
          .findAll("button.linked")
          .map((button) => button.text().split(" · ")[0]),
      ).toEqual(organization.missionIds);
      for (const id of organization.characterIds) {
        const personLink = card
          .findAll("a")
          .find((link) => link.attributes("href")?.includes(characterPath(id)));
        expect(personLink).toBeDefined();
        expect(personLink!.text()).toBe(characterById(id)!.name);
      }
      const expectedSources = party.sources.filter((source) =>
        organization.sourceIds?.includes(source.id),
      );
      expect(
        card
          .findAll(".historical-source")
          .map((link) => link.attributes("href")),
      ).toEqual(expectedSources.map((source) => source.url));
    }
    for (const link of field.findAll("a")) {
      const href = link.attributes("href");
      if (!href || !/^#?\//.test(href)) continue;
      const resolved = router.resolve(href.replace(/^#/, ""));
      expect(resolved.matched.length).toBeGreaterThan(0);
      expect(resolved.name).not.toBe("not-found");
    }
  });

  it("redirects the old political-field anchor with its query and highlights C3", async () => {
    const { app, router } = await open(
      "/parties?community=white-workers&ending=R4&note=retained#companions",
    );
    expect(router.currentRoute.value.path).toBe("/rainbow-coalition");
    expect(router.currentRoute.value.query).toEqual({
      community: "white-workers",
      ending: "R4",
      note: "retained",
    });
    expect(router.currentRoute.value.hash).toBe("#companions");
    expect(app.find("#companions.coalition-political-field").exists()).toBe(
      true,
    );
    expect(
      app.find("#nav .nav-item.active").attributes("data-navigation-item"),
    ).toBe("C3");
    const chapterLink = app
      .findAll(".coalition-navigation a")
      .find((link) => link.text() === "联盟与党派");
    expect(chapterLink).toBeDefined();
    expect(chapterLink!.attributes("href")).toContain("#companions");
    expect(chapterLink!.attributes("href")).toContain(
      "community=white-workers",
    );
  });

  it("selects all eight community perspectives without losing the section anchor or unrelated parameters", async () => {
    const { app, router } = await open(
      "/rainbow-coalition?community=unknown&ending=R4&note=retained#coalition-communities",
    );
    const controls = app.findAll(".coalition-map-nodes button");
    expect(controls).toHaveLength(8);
    expect(controls[0]!.attributes("aria-pressed")).toBe("true");
    expect(app.find("#coalition-group-detail h3").text()).toBe(
      coalition.groups[0]!.name,
    );
    for (const [index, group] of coalition.groups.entries()) {
      expect(controls[index]!.attributes("data-coalition-group")).toBe(
        group.id,
      );
      expect(controls[index]!.attributes("aria-controls")).toBe(
        "coalition-group-detail",
      );
      await controls[index]!.trigger("click");
      await flushPromises();
      expect(router.currentRoute.value.query.community).toBe(group.id);
      expect(router.currentRoute.value.query.note).toBe("retained");
      expect(router.currentRoute.value.query.ending).toBe("R4");
      expect(router.currentRoute.value.hash).toBe("#coalition-communities");
      expect(
        controls.filter(
          (control) => control.attributes("aria-pressed") === "true",
        ),
      ).toHaveLength(1);
      const selectedConnections = app.findAll(
        ".coalition-relationship-map line.is-selected[data-coalition-connection]",
      );
      expect(selectedConnections).toHaveLength(1);
      expect(
        selectedConnections[0]!.attributes("data-coalition-connection"),
      ).toBe(group.id);
      const detail = app.find("#coalition-group-detail");
      expect(detail.find("h3").text()).toBe(group.name);
      expect(detail.text()).toContain(group.contribution);
      expect(detail.text()).toContain(group.tension);
      expect(
        detail.findAll(".coalition-group-priorities li").map((li) => li.text()),
      ).toEqual(group.priorities);
    }
  });

  it("presents the eight independent networks around UPF and restores the selected relationship from a direct link", async () => {
    const { app, router } = await open(
      "/rainbow-coalition?community=veterans&ending=R5#coalition-communities",
    );
    const diagram = app.find("figure.coalition-relationship-map");
    expect(diagram.exists()).toBe(true);
    const centre = diagram.find(".coalition-map-centre");
    expect(centre.text()).toContain(coalition.identity.name);
    expect(centre.text()).toContain(coalition.identity.formalName);
    expect(centre.text()).toContain(coalition.identity.acronym);
    const controls = diagram.findAll(".coalition-map-nodes button");
    expect(controls).toHaveLength(coalition.groups.length);
    expect(
      diagram
        .findAll("line[data-coalition-connection]")
        .map((line) => line.attributes("data-coalition-connection")),
    ).toEqual(coalition.groups.map((group) => group.id));
    for (const [index, group] of coalition.groups.entries()) {
      expect(controls[index]!.text()).toContain(group.name);
      expect(controls[index]!.text()).toContain(group.english);
    }
    expect(diagram.find("figcaption").text()).toMatch(/连线.*协作/);
    expect(diagram.find("figcaption").text()).toMatch(/游戏.*扩展/);
    expect(diagram.find("figcaption").text()).toMatch(/历史.*正式组织结构/);
    expect(
      diagram
        .find('button[data-coalition-group="veterans"]')
        .attributes("aria-pressed"),
    ).toBe("true");
    expect(
      diagram
        .find("line.is-selected[data-coalition-connection]")
        .attributes("data-coalition-connection"),
    ).toBe("veterans");
    expect(app.find("#coalition-group-detail h3").text()).toBe(
      coalition.groups.find((group) => group.id === "veterans")!.name,
    );
    await router.push(
      "/rainbow-coalition?community=latino-community&ending=R5#coalition-communities",
    );
    await flushPromises();
    expect(
      diagram
        .find('button[data-coalition-group="latino-community"]')
        .attributes("aria-pressed"),
    ).toBe("true");
    expect(
      diagram
        .find("line.is-selected[data-coalition-connection]")
        .attributes("data-coalition-connection"),
    ).toBe("latino-community");
    expect(app.find("#coalition-group-detail h3").text()).toBe(
      coalition.groups.find((group) => group.id === "latino-community")!.name,
    );
  });

  it("previews one ending at a time while every route still converges on M60", async () => {
    const { app, router } = await open(
      "/rainbow-coalition?community=latino-community#coalition-endings",
    );
    const controls = app.findAll(".coalition-ending-controls button");
    expect(controls).toHaveLength(5);
    expect(controls[1]!.attributes("aria-pressed")).toBe("true");
    expect(missionLabels(app.find("#coalition-ending-detail"))).toEqual(
      archive.routes.find((route) => route.id === "R2")!.missionIds,
    );
    for (const [index, ending] of coalition.routes.entries()) {
      await controls[index]!.trigger("click");
      await flushPromises();
      expect(router.currentRoute.value.query.ending).toBe(ending.routeId);
      expect(router.currentRoute.value.query.community).toBe(
        "latino-community",
      );
      expect(router.currentRoute.value.hash).toBe("#coalition-endings");
      const detail = app.find("#coalition-ending-detail");
      const route = archive.routes.find((item) => item.id === ending.routeId)!;
      expect(detail.find("h3").text()).toBe(ending.title);
      expect(missionLabels(detail)).toEqual(route.missionIds);
      expect(detail.findAll(".linked").length).toBeLessThan(21);
      expect(detail.find(".place-text-link").attributes("href")).toContain(
        `/routes/${ending.routeId.toLowerCase()}`,
      );
      expect(detail.find(".coalition-ending-convergence").text()).toContain(
        "M60",
      );
      expect(detail.find(".coalition-ending-convergence").text()).toContain(
        "Simone在所有路线存活",
      );
    }
    await router.push("/rainbow-coalition?ending=unknown#coalition-endings");
    await flushPromises();
    expect(controls[1]!.attributes("aria-pressed")).toBe("true");
    expect(app.find("#coalition-ending-detail h3").text()).toBe("破碎的彩虹");
  });

  it("identifies every person's established role and keeps Redmond outside the founding organizers", async () => {
    const { app } = await open();
    const people = app.find("#coalition-people");
    expect(people.findAll(".coalition-person")).toHaveLength(11);
    for (const person of coalition.people) {
      const character = characterById(person.characterId)!;
      const category = people.find(`[data-category="${person.category}"]`);
      const card = category
        .findAll(".coalition-person")
        .find((item) =>
          item
            .find(".coalition-person-heading")
            .attributes("href")
            ?.includes(characterPath(character.id)),
        );
      expect(card, character.name).toBeDefined();
      expect(card!.find(".coalition-person-heading strong").text()).toBe(
        character.name,
      );
      expect(card!.find(".coalition-person-heading small").text()).toBe(
        character.role,
      );
    }
    const core = people.find('[data-category="core"]');
    expect(core.text()).toContain("Franklin Humphrey");
    expect(core.findAll(".coalition-person")).toHaveLength(4);
    expect(core.text()).not.toContain("Redmond");
    expect(people.find('[data-category="partners"]').text()).not.toContain(
      "Redmond",
    );
    const interlocutors = people.find('[data-category="interlocutors"]');
    expect(interlocutors.findAll(".coalition-person")).toHaveLength(1);
    expect(interlocutors.text()).toContain("Clarence 'Clay' Redmond");
    expect(interlocutors.text()).toContain("独立的黑人建制派网络");
    expect(interlocutors.text()).toContain("不隶属于家族");
  });

  it("keeps reconstruction, founding, and Franklin's death in order and resolves epilogue mission links", async () => {
    const { app } = await open();
    const stages = app.findAll(".coalition-timeline > li");
    expect(stages).toHaveLength(8);
    expect(
      stages
        .slice(0, 3)
        .map((stage) => stage.attributes("data-coalition-stage")),
    ).toEqual(["ruins", "formation", "loss"]);
    expect(missionLabels(stages[0]!)).toEqual(["M31", "M32"]);
    expect(missionLabels(stages[1]!)).toEqual(["M33"]);
    expect(missionLabels(stages[2]!)).toEqual(["M34", "M35"]);
    expect(stages[0]!.text()).toContain("Franklin幸存");
    const legacy = stages[stages.length - 1]!;
    expect(missionLabels(legacy)).toEqual(["M60", "E01", "E08"]);
    for (const id of ["E01", "E08"])
      expect(legacy.text()).toContain(`${id} · ${missionById(id)!.title}`);
    expect(app.find(".coalition-timeline").text()).not.toContain("undefined");
  });

  it("opens all three coalition scenes in the keyboard gallery and closes it when leaving the page", async () => {
    const { app, router } = await open();
    const gallery = app.find("dialog.concept-lightbox");
    expect(coalitionArtworks).toHaveLength(3);
    for (const art of coalitionArtworks) {
      const opener = app
        .findAll("button")
        .find(
          (button) =>
            button.attributes("aria-label") === `放大概念图：${art.title}`,
        );
      expect(opener).toBeDefined();
      await opener!.trigger("click");
      await flushPromises();
      expect(gallery.attributes()).toHaveProperty("open");
      expect(gallery.find("img").attributes("src")).toContain(art.src);
    }
    await app.find(".place-hero .hero-image-open").trigger("click");
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      coalitionArt("hall").src,
    );
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      coalitionArt("aid").src,
    );
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      coalitionArt("delegates").src,
    );
    await router.push("/parties");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
});
