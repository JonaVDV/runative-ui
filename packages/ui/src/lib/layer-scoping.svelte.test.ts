import { afterEach, expect, test } from "vite-plus/test";
import { createRawSnippet } from "svelte";
import { render } from "vitest-browser-svelte";
import "$lib/styles/main.css";
import { Button } from "$lib";

const red = "rgb(255, 0, 0)";
const children = createRawSnippet(() => ({ render: () => "<span>Button</span>" }));

const sheets: HTMLStyleElement[] = [];
afterEach(() => sheets.splice(0).forEach((s) => s.remove()));

function addCss(css: string, where: "first" | "last") {
  const sheet = document.createElement("style");
  sheet.textContent = css;
  document.head[where === "first" ? "prepend" : "append"](sheet);
  sheets.push(sheet);
}

function renderButton(className?: string) {
  const { container } = render(Button, { class: className, children });
  return getComputedStyle(container.querySelector(".button")!).backgroundColor;
}

test("a plain unlayered class overrides the component's background", () => {
  addCss(`.bg-red { background-color: ${red}; }`, "last");
  expect(renderButton("bg-red")).toBe(red);
});

const tailwind = `@layer theme, base, components, utilities;
@layer base { button { background-color: transparent; } }
@layer utilities { .bg-red { background-color: ${red}; } }`;

const order = "@layer theme, base, runative, components, utilities;";

test.each(["first", "last"] as const)(
  "with the documented layer order, Tailwind loaded %s: utilities win, preflight loses",
  (where) => {
    addCss(tailwind, where);
    addCss(order, "first");
    expect(renderButton("bg-red")).toBe(red);
    expect(renderButton()).not.toBe("rgba(0, 0, 0, 0)");
  },
);
