import { expect, test } from "vite-plus/test";
import * as ui from "../src/lib/index.js";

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
