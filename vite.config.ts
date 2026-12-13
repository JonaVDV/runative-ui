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
    ignorePatterns: ["**/.svelte-kit/**", "**/dist/**", "**/*.svelte", "packages/ui/src/**"],
  },
  test: {
    include: [],
  },
  run: {
    cache: true,
    // Uncached tasks get the full environment; cached ones only a short
    // allowlist. Release needs GITHUB_TOKEN (changelog), the OIDC
    // ACTIONS_ID_TOKEN_* vars (trusted publishing) and CHANGESETS_OUTPUT (the
    // action's tags/releases), and a publish must never replay from cache.
    tasks: {
      "changeset:version": {
        command: "changeset version && vp fmt && vp install --lockfile-only",
        cache: false,
      },
      "changeset:publish": { command: "changeset publish", cache: false },
    },
  },
  staged: {
    "*": "vp check --fix",
  },
});
