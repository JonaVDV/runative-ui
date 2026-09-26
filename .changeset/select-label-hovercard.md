---
"@runative/ui": minor
---

New components: `Select`, `Label` and `HoverCard`.

**`Select`** is fully styleable where `appearance: base-select` is supported — button, picker, options, checkmark and group labels all theme through `--select-*` properties — and degrades to a native select with a painted chevron elsewhere. Options come from either an `options` array or an `<option>` snippet. `multiple` is deliberately not supported; use `Combobox` for multi-select.

**`Label`** renders `<Text as="label" variant="label">`, so restyling the `label` variant restyles both.

**`HoverCard`** opens a `Popover` on pointer interest rather than a click, with symmetric open/close delays.

`Text` now types its rest props through `SvelteHTMLElements[TAs]`, so `for`, `href` and other element-specific attributes type-check against whatever `as` renders.
