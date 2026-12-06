/// <reference types="vite/client" />
import "../src/lib/styles/main.css";
import "./scales.css";
import type { Preview } from "@storybook/sveltekit";
import polyfill from "@oddbird/css-anchor-positioning/fn";

const preview: Preview = {
  async beforeAll() {
    if (typeof document !== "undefined" && !("anchorName" in document.body.style)) {
      await polyfill().then(() => {
        console.log("CSS Anchor Positioning Polyfill loaded");
      });
    }

    console.log("Looks like CSS Anchor Positioning is supported natively, no polyfill needed");
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
    layout: "fullscreen",
  },
};

export default preview;
