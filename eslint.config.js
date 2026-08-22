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
  { ignores: ["**/*.js", "**/*.ts", "**/*.mjs", "**/*.cjs"] },
  svelte.configs.recommended,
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
