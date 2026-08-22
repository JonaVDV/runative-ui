import { defineConfig } from "vite-plus";

export default defineConfig({
  // `svelte: {}` is what makes oxfmt format `.svelte` at all — without it they
  // are silently skipped.
  fmt: {
    svelte: {},
    ignorePatterns: ["**/.svelte-kit/**", "**/dist/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    // ponytail: oxlint can't resolve `.svelte` imports, so svelte-check owns
    // Svelte source. Drop these once oxlint gains Svelte support.
    ignorePatterns: ["**/.svelte-kit/**", "**/dist/**", "**/*.svelte", "packages/ui/src/**"],
  },
  run: {
    cache: true,
  },
  staged: {
    "*": "vp check --fix",
  },
});
