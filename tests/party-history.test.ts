import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { historyGuide } from "../src/data/black-panther-history";
import { party } from "../src/data/parties";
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
});

async function open(path = "/parties") {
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

describe("the Black Panther Party historical reader", () => {
  it("keeps the full fourteen-topic history readable and attributes every paragraph to the correct source", async () => {
    const { app } = await open();
    const reader = app.find("#historical-party");
    expect(reader.findAll(".history-primer-topic")).toHaveLength(14);
    for (const topic of historyGuide.topics) {
      const article = reader.find(`#bpp-${topic.id}`);
      const paragraphs = article.findAll(".history-primer-paragraph");
      expect(paragraphs).toHaveLength(topic.paragraphs.length);
      for (const [index, paragraph] of topic.paragraphs.entries()) {
        const rendered = paragraphs[index]!;
        expect(rendered.isVisible()).toBe(true);
        expect(rendered.element.closest("details")).toBeNull();
        expect(rendered.text()).toContain(paragraph.text);
        const citations = rendered.findAll("sup a");
        expect(citations).toHaveLength(paragraph.sourceIds.length);
        for (const [sourceIndex, id] of paragraph.sourceIds.entries()) {
          const position = historyGuide.sources.findIndex(
            (source) => source.id === id,
          );
          const source = historyGuide.sources[position]!;
          const citation = citations[sourceIndex]!;
          expect(citation.attributes("href")).toBe(source.url);
          expect(citation.text()).toBe(`[${position + 1}]`);
          expect(citation.attributes("aria-label")).toContain(source.title);
          expect(citation.attributes("rel")).toContain("noopener");
        }
      }
    }
    expect(reader.find(".history-primer-boundary").text()).toBe(
      historyGuide.boundary,
    );
  });

  it("navigates between historical topics without losing reading options and separates optional game adaptations", async () => {
    const { app, router } = await open("/parties?line=C02&reader=history");
    const reader = app.find("#historical-party");
    const navigation = reader.find("nav[aria-label='黑豹党历史主题']");
    expect(navigation.findAll("a")).toHaveLength(14);
    await navigation.find('a[href*="bpp-internationalism"]').trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.hash).toBe("#bpp-internationalism");
    expect(router.currentRoute.value.query).toEqual({
      line: "C02",
      reader: "history",
    });
    expect(reader.findAll(".history-primer-adaptation[open]")).toHaveLength(0);
    const liberation = reader.find("#bpp-liberation");
    const adaptation = liberation.find("details.history-primer-adaptation");
    await adaptation.find("summary").trigger("click");
    expect(adaptation.attributes()).toHaveProperty("open");
    const topic = historyGuide.topics.find((item) => item.id === "liberation")!;
    expect(adaptation.find("p").text()).toBe(topic.adaptation.text);
    expect(
      adaptation
        .findAll(".linked")
        .map((button) => button.text().split(" · ")[0]),
    ).toEqual(topic.adaptation.missionIds);
    expect(
      liberation
        .findAll(".history-primer-paragraph")
        .every((paragraph) => paragraph.element.closest("details") === null),
    ).toBe(true);
  });

  it("provides the complete source directory and standalone download while preserving the historical comparison", async () => {
    const { app } = await open();
    const reader = app.find("#historical-party");
    const sources = reader.find("details.history-primer-sources");
    expect(sources.attributes("open")).toBeUndefined();
    await sources.find("summary").trigger("click");
    expect(sources.attributes()).toHaveProperty("open");
    const links = sources.findAll("ol li a");
    expect(links).toHaveLength(historyGuide.sources.length);
    expect(links.map((link) => link.attributes("href"))).toEqual(
      historyGuide.sources.map((source) => source.url),
    );
    expect(reader.find("a[download]").attributes("href")).toMatch(
      /ALL_POWER_Black_Panther_History\.md$/,
    );
    const comparison = reader.find(".party-history-table");
    expect(comparison.findAll("tbody tr")).toHaveLength(6);
    expect(comparison.text()).toContain(party.history.differences[0]![2]);
    expect(reader.find(".history-primer-game-boundary").text()).toContain(
      historyGuide.gameBoundary,
    );
    expect(reader.find(".history-primer-reading-note").text()).toContain(
      historyGuide.readingNote,
    );
  });
});
