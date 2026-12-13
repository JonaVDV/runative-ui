import { afterEach, beforeEach, describe, expect, test } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser/context";
import { render } from "vitest-browser-svelte";
import "$lib/styles/main.css";
import ShellHarness from "./ShellHarness.test.svelte";

// Layout behaviour of Shell + Sidebar, measured in a real browser.
// Desktop = 1280px, mobile = 375px; the default breakpoint is 48rem (768px).

const aside = () => document.querySelector("aside")!;
const overlay = () => document.querySelector<HTMLElement>(".sidebar-overlay")!;
const shell = () => document.querySelector<HTMLElement>(".primary-layout")!;
const tracks = () =>
  getComputedStyle(shell())
    .gridTemplateColumns.replace(/\[[^\]]*\]/g, "")
    .trim()
    .split(/\s+/);
const toggle = () => userEvent.click(page.getByRole("button", { name: "Toggle sidebar" }));
// Lets the 0.3s translate/max-width/track transitions settle before measuring.
const settle = () => new Promise((r) => setTimeout(r, 400));

describe("desktop", () => {
  beforeEach(() => page.viewport(1280, 800));

  test("expanded sidebar fills its 16rem track and shows no overlay", async () => {
    render(ShellHarness);
    await settle();
    expect(aside().getBoundingClientRect().width).toBe(256);
    expect(tracks()[0]).toBe("256px");
    expect(getComputedStyle(overlay()).display).toBe("none");
  });

  test("Escape outside the sidebar does not collapse it", async () => {
    render(ShellHarness);
    page.getByRole("link", { name: "Content link" }).element().focus();
    await userEvent.keyboard("{Escape}");
    expect(aside().dataset.collapsed).toBe("false");
  });

  test("closed off-canvas sidebar leaves no overlay, no track and no tab stops", async () => {
    render(ShellHarness, { collapsible: "off-canvas" });
    await toggle();
    await settle();
    expect(getComputedStyle(overlay()).display).toBe("none");
    expect(tracks()[0]).toBe("0px");
    expect(getComputedStyle(aside()).visibility).toBe("hidden");
  });

  test.each([false, true])("asides land in their tracks (cssProp: %s)", async (cssProp) => {
    render(ShellHarness, { cssProp });
    await settle();
    const [sidebar, panel] = [...document.querySelectorAll("aside")].map((el) =>
      getComputedStyle(el),
    );
    expect(sidebar.gridColumnStart).toBe("sidebar-start");
    expect(sidebar.gridRowEnd).toBe("-1");
    expect(panel.gridColumnStart).toBe("panel-start");
  });
});

describe("mobile", () => {
  beforeEach(() => page.viewport(375, 800));
  afterEach(() => page.viewport(1280, 800));

  test("drawer starts closed", async () => {
    render(ShellHarness);
    await settle();
    expect(aside().getBoundingClientRect().right).toBeLessThanOrEqual(0);
    expect(getComputedStyle(overlay()).display).toBe("none");
  });

  // Independent of the initial state, so these keep testing one thing each.
  const drawerOpen = () => aside().getBoundingClientRect().x >= 0;
  const setDrawer = async (open: boolean) => {
    await settle();
    // An open drawer's overlay covers the header, so close via the overlay.
    // Dispatched, not userEvent: a full-width drawer leaves no overlay to click.
    if (drawerOpen() !== open) await (open ? toggle() : overlay().click());
    await settle();
  };

  test("open drawer is --sidebar-max-width wide, not full width", async () => {
    render(ShellHarness);
    await setDrawer(true);
    expect(aside().getBoundingClientRect().width).toBe(256);
  });

  test("closed drawer is out of the tab order", async () => {
    render(ShellHarness);
    await setDrawer(false);
    page.getByRole("button", { name: "Toggle sidebar" }).element().focus();
    await userEvent.tab();
    expect(aside().contains(document.activeElement)).toBe(false);
  });
});

describe("--sidebar-mobile-breakpoint knob", () => {
  afterEach(() => page.viewport(1280, 800));

  test("Shell and Sidebar switch to the drawer at the same width", async () => {
    // 900px sits between the default 48rem and a 60rem knob.
    await page.viewport(900, 800);
    render(ShellHarness);
    shell().style.setProperty("--sidebar-mobile-breakpoint", "60rem");
    await settle();
    // Below the knob the Shell drops the track, so the sidebar must be a drawer.
    expect(tracks()[0]).toBe("0px");
    expect(getComputedStyle(aside()).position).toBe("fixed");
  });
});
