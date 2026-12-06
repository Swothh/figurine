import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

const src = (name) => fileURLToPath(new URL(`../packages/${name}/src/index.ts`, import.meta.url));

// The site uses the libraries' sources directly, so it always shows the current code.
export default defineConfig({
  integrations: [react()],
  telemetry: false,
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      alias: {
        "@figurine/core": src("core"),
        "@figurine/parts": src("parts"),
        "@figurine/react": src("react"),
      },
    },
  },
});
