import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const pkg = (name: string) => fileURLToPath(new URL(`./packages/${name}/src/index.ts`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@figurine/core": pkg("core"),
      "@figurine/parts": pkg("parts"),
      "@figurine/react": pkg("react"),
      "@figurine/export": pkg("export"),
    },
  },
  test: {
    projects: [
      { extends: true, test: { name: "core", root: "packages/core" } },
      { extends: true, test: { name: "parts", root: "packages/parts" } },
      { extends: true, test: { name: "react", root: "packages/react", environment: "jsdom" } },
      { extends: true, test: { name: "export", root: "packages/export" } },
      { extends: true, test: { name: "mcp", root: "packages/mcp" } },
    ],
  },
});
