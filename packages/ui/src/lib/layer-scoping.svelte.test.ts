import { afterEach, expect, test } from "vite-plus/test";
import { createRawSnippet } from "svelte";
import { render } from "vitest-browser-svelte";
import "$lib/styles/main.css";
import { Alert, Badge, Button, Heading, Text, Toggle } from "$lib";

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

// Svelte --props land on a display:contents wrapper, so the button only inherits them.
// Variants must not write the public var on the element, or they shadow the inherited one.
test.each(["primary", "secondary", "ghost", "outline", "danger"] as const)(
  "an inherited --button-background beats the %s variant",
  (variant) => {
    addCss(`.wrap { --button-background: ${red}; }`, "last");
    const { container } = render(Button, { variant, children });
    const button = container.querySelector(".button")!;
    const wrap = document.createElement("div");
    wrap.className = "wrap";
    button.replaceWith(wrap);
    wrap.append(button);
    expect(getComputedStyle(button).backgroundColor).toBe(red);
  },
);

test.each(["primary", "stripped"] as const)("the reset applies to the %s variant", (variant) => {
  const { container } = render(Button, { variant, children });
  const style = getComputedStyle(container.querySelector(".button")!);
  expect([style.display, style.cursor]).toEqual(["inline-flex", "pointer"]);
});

test("stripped gets no variant styling", () => {
  const { container } = render(Button, { variant: "stripped", children });
  const style = getComputedStyle(container.querySelector(".button")!);
  expect([style.backgroundColor, style.paddingTop]).toEqual(["rgba(0, 0, 0, 0)", "0px"]);
});

test("a custom variant only has to set the public hooks", () => {
  addCss(`.button[data-variant="pill"] { --button-background: ${red}; }`, "last");
  // @ts-expect-error: consumers add "pill" via module augmentation
  const { container } = render(Button, { variant: "pill", children });
  const style = getComputedStyle(container.querySelector(".button")!);
  expect([style.backgroundColor, style.paddingTop]).toEqual([red, "12px"]);
});

const inherited = [
  ...(["default", "success", "warning", "danger", "info"] as const).flatMap((variant) => [
    { Component: Badge, props: { variant }, prop: "--badge-color", css: "color" },
    { Component: Alert, props: { variant }, prop: "--alert-background", css: "backgroundColor" },
  ]),
  ...(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map((variant) => ({
    Component: Heading,
    props: { variant },
    prop: "--heading-color",
    css: "color",
  })),
  ...(["small", "lead", "muted"] as const).map((variant) => ({
    Component: Text,
    props: { variant },
    prop: "--text-color",
    css: "color",
  })),
  ...(["sm", "lg"] as const).map((size) => ({
    Component: Toggle,
    props: { size },
    prop: "--toggle-font-size",
    css: "fontSize",
    value: "20px",
  })),
  ...(["h1", "h6"] as const).map((variant) => ({
    Component: Heading,
    props: { variant },
    prop: "--heading-font-size",
    css: "fontSize",
    value: "20px",
  })),
] as const;

test.each(inherited)(
  "an inherited $prop beats $Component.name $props",
  ({ Component, props, prop, css, value }) => {
    const v = value ?? red;
    addCss(`.wrap { ${prop}: ${v}; }`, "last");
    // oxlint-disable-next-line typescript/no-explicit-any
    const { container } = render(Component as any, { ...props, children });
    const el = container.firstElementChild!;
    const wrap = document.createElement("div");
    wrap.className = "wrap";
    el.replaceWith(wrap);
    wrap.append(el);
    expect(getComputedStyle(el)[css as "color"]).toBe(v);
  },
);
