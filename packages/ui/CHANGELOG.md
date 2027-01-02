# @runative/ui

## 0.2.0

### Minor Changes

- feat: add focus group utility and interest invoker utilities ([#2](https://github.com/JonaVDV/runative-ui/pull/2))

### Patch Changes

- fix: remove 1px margin on the first button of a vertical button group ([#9](https://github.com/JonaVDV/runative-ui/pull/9))

- fix: make vertical seperators show up properly in grid/flex envoirements and in buttongroups ([#4](https://github.com/JonaVDV/runative-ui/pull/4))

- feat: add a way to customize the hover tints, and make sure the cascade works properly ([#3](https://github.com/JonaVDV/runative-ui/pull/3))

- breaking: deprecate stripped variant from button. use "none" instead ([#5](https://github.com/JonaVDV/runative-ui/pull/5))

## 0.1.1

### Patch Changes

- `Table` now passes its attributes (`class`, `id`, `data-*`, …) through to the `<table>`, and only sets `aria-describedby` on its scroll region when there is a caption to point at. ([`889612e`](https://github.com/JonaVDV/runative-ui/commit/889612e694894ba47f972cc8cdce7579ffc98a56))

## 0.1.0

### Minor Changes

- First release of `@runative/ui`: Svelte 5 components built on native HTML and modern CSS, themed entirely through custom properties.

  **Components**

  - Layout: `Shell`, `Sidebar`, `Card`, `Item`, `Separator`, `Empty`
  - Navigation: `Breadcrumbs`, `Tabs`, `DropdownMenu`, `Command`
  - Overlays: `Dialog`, `Drawer`, `Sheet`, `Popover`, `HoverCard`, `Tooltip`
  - Actions: `Button`, `ButtonGroup`, `Toggle`, `ToggleGroup`
  - Forms: `Input`, `InputGroup`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `Radio`, `Switch`, `Range`, `Label`, `Progress`, `Spinner`
  - Content: `Heading`, `Text`, `Badge`, `Alert`, `Avatar`, `Accordion`, `Table`, `Kbd`, `Skeleton`

  **Styling**

  - Import `@runative/ui/styles` once. It brings the colour tokens, a small reset, layout helpers and `.sr-only`, all in `@layer runative.*`, so your own unlayered CSS always wins without `!important`.
  - Theme with four root colours (`--color-primary`, `--color-surface`, `--color-text`, `--color-danger`); the rest of the palette derives from them. For dark regions use `light-dark()` with `color-scheme`.
  - Every component exposes `--component-*` custom properties in three layers: base values, oklch deltas for derived hover/active states, and full per-state overrides.
  - Stock variants live inside each component, so you only ship the ones you import. Add your own by augmenting the variant registry (`interface ButtonVariants { pill: true }`) and writing `.button[data-variant="pill"] { … }`.
  - Component spacing is in `em`, so it scales with each component's own font size. The library picks no fonts or type scale; every `--fs-*`/`--fw-*` read has a fallback.
