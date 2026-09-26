import { expect, test } from "vite-plus/test";
import * as ui from "../src/lib/index.js";

// ponytail: barrel smoke test — catches a component dropped from the public API.
// The list is deliberately spelled out: adding a component means adding a line
// here, which is the only thing that makes the test worth having.
const single = [
  "Accordion",
  "Alert",
  "Avatar",
  "Badge",
  "Button",
  "ButtonGroup",
  "Card",
  "Dialog",
  "Drawer",
  "Empty",
  "Heading",
  "HoverCard",
  "Item",
  "Kbd",
  "Popover",
  "Separator",
  "Sheet",
  "Shell",
  "Skeleton",
  "Text",
  "Toggle",
  "Tooltip",
];

const namespaced = [
  "Breadcrumbs",
  "Combobox",
  "Command",
  "DropdownMenu",
  "Form",
  "Sidebar",
  "Table",
  "Tabs",
];

test("exports its public components", () => {
  expect(Object.keys(ui)).toEqual(expect.arrayContaining([...single, ...namespaced]));
});

test("multi-part components are namespaces, not empty objects", () => {
  for (const name of namespaced) {
    expect(Object.keys(ui[name as keyof typeof ui])).not.toHaveLength(0);
  }
});

test("exports the Kbd modifier constants", () => {
  expect(ui).toMatchObject({ cmd: "⌘", ctrl: "⌃", alt: "⌥", shift: "⇧" });
});
