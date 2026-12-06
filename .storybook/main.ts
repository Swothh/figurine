import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

const src = (name: string) => fileURLToPath(new URL(`../packages/${name}/src/index.ts`, import.meta.url));

const config: StorybookConfig = {
  stories: ["../packages/*/stories/**/*.stories.tsx"],
  framework: { name: "@storybook/react-vite", options: {} },
  core: { disableTelemetry: true },
  staticDirs: [{ from: "../assets/logo", to: "/logo" }],
  viteFinal: async (cfg) => {
    cfg.resolve ??= {};
    cfg.resolve.alias = {
      ...(cfg.resolve.alias as Record<string, string> | undefined),
      "@figurine/core": src("core"),
      "@figurine/parts": src("parts"),
      "@figurine/react": src("react"),
      "@figurine/export": src("export"),
    };
    return cfg;
  },
};

export default config;
