import { expect, test } from "vite-plus/test";
import { render } from "vitest-browser-svelte";
import Probe from "./Probe.svelte";

test("renders its count in a real browser", async () => {
  const screen = render(Probe, { count: 42 });
  await expect.element(screen.getByText("42")).toBeInTheDocument();
});
