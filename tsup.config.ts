import path from "node:path";
import { defineConfig } from "tsup";

const coreEntry = path.resolve("src/core/index.ts");

export default defineConfig([
  {
    entry: { index: "src/core/index.ts" },
    format: ["esm"],
    dts: true,
    splitting: false,
    clean: true,
    target: "es2020",
  },
  {
    entry: { "lite/index": "src/lite/index.ts" },
    format: ["esm"],
    dts: true,
    splitting: false,
    clean: false,
    external: ["active-i18n"],
    target: "es2020",
    esbuildOptions(options) {
      options.alias = { "active-i18n": coreEntry };
    },
  },
  {
    entry: { "react/index": "src/react/index.ts" },
    format: ["esm"],
    dts: true,
    splitting: false,
    clean: false,
    external: ["react", "react/jsx-runtime", "active-i18n"],
    target: "es2020",
    banner: { js: '"use client";' },
    esbuildOptions(options) {
      options.alias = { "active-i18n": coreEntry };
    },
  },
  {
    entry: { "state/index": "src/state/index.ts" },
    format: ["esm"],
    dts: true,
    splitting: false,
    clean: false,
    external: [
      "react",
      "react/jsx-runtime",
      "active-state",
      "active-state/react",
      "active-i18n",
    ],
    target: "es2020",
    banner: { js: '"use client";' },
    esbuildOptions(options) {
      options.alias = { "active-i18n": coreEntry };
    },
  },
]);
