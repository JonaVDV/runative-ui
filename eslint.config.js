// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import path from "node:path";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import svelte from "eslint-plugin-svelte";
import ts from "typescript-eslint";

// ponytail: eslint exists here ONLY for `.svelte` files — oxlint (via `vp check`)
// can't parse them. Everything else is oxlint's. Delete this once oxlint ships
// Svelte support.
const gitignorePath = path.resolve(import.meta.dirname, ".gitignore");

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  // Hand plain JS/TS to oxlint, but keep `.svelte.ts` / `.svelte.js` rune
  // modules here — the negation matters: `**/*.ts` alone also swallows
  // `*.svelte.ts`, leaving those files linted by neither tool.
  {
    ignores: ["**/*.{js,cjs,mjs,ts,cts,mts}", "!**/*.svelte.{js,ts}", "**/storybook-static/**"],
  },
  svelte.configs.recommended,
  storybook,
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: [".svelte"],
        parser: ts.parser,
      },
    },
  },
);
