import { svelteDevtools } from "@sveltejs/vite-devtools-svelte";
import { page_data } from "@mdsvex/plugin-page-data";
import { external_links } from "@mdsvex/plugin-external-links";
import { toc } from "@mdsvex/plugin-toc";
import { anchors } from "@mdsvex/plugin-anchors";
import { figures } from "@mdsvex/plugin-figures";
import { code_blocks } from "@mdsvex/plugin-code-blocks";
import { tabs } from "@mdsvex/plugin-tabs";
import { steps } from "@mdsvex/plugin-steps";
import { callouts } from "@mdsvex/plugin-callouts";
import { mdsvex } from "mdsvex";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    svelteDevtools(),
    mdsvex({
      heading_ids: true,
      unwrap_images: true,
      plugins: [
        callouts(),
        steps(),
        tabs(),
        code_blocks(),
        figures(),
        anchors(),
        toc(),
        external_links(),
        page_data(),
      ],
    }),

    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },

      // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
      // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
      adapter: adapter(),
    }),
  ],
  devtools: {
    //@ts-ignore
    apply: "serve",
    clientAuth: true,
  },
});
