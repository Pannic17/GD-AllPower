import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { legacyPages } from "./src/router/legacy.ts";

function legacyRedirects(): Plugin {
  return {
    name: "all-power-legacy-redirects",
    generateBundle() {
      for (const [fileName, route] of Object.entries(legacyPages)) {
        const destination = `./#${route}`;
        this.emitFile({
          type: "asset",
          fileName,
          source: `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ALL POWER · 正在打开</title><script>const anchor=location.hash.slice(1);location.replace(${JSON.stringify(destination)}+(anchor?'#'+encodeURIComponent(anchor):''));</script><p>页面已迁移。<a href="${destination}">打开叙事档案</a></p></html>`,
        });
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/GD-AllPower/",
  plugins: [vue(), legacyRedirects()],
  build: { outDir: "dist", emptyOutDir: true },
  test: { environment: "jsdom", include: ["tests/**/*.test.ts"] },
});
