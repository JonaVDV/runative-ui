---
"@runative/ui": minor
---

Variant presets are now consumer-reachable, and consistent.

Previously 7 components imported their own `*.variants.css` (forced on you, no
way to swap the preset) while the other 15 were imported only by their
Storybook stories — so `Alert`, `Dialog`, `Input`, `Select`, `Combobox`,
`Sidebar` and friends shipped **unvariant-ed** to real consumers, with no path
in the exports map to reach the file at all.

All 22 now live flat under `styles/variants/` and no component imports its own.
`styles/main.css` pulls in `styles/variants.css`, which imports the lot, so the
default install looks the same as before.

- Own one: `@runative/ui/styles/variants/badge.css` resolves, so you can skip
  `variants.css` and import only the presets you keep.
- Own them all: `npx @runative/ui eject` copies the files into your project
  (defaults to `src/styles/runative/`, `--out` to change it, or name the
  components you want). Not a postinstall — it only runs when you ask.
- Restyle in place: every preset sits in `@layer components`, so an unlayered
  rule in your own CSS wins without `!important`.

Also fixes two things this surfaced:

- `main.css` imported `layout.variants.css`, which no longer exists.
- `Card` fell back to a literal `white` instead of `--color-surface-raised`, so
  it stayed white inside a `color-scheme: dark` region while its text went
  light — white on white. It was the last literal colour fallback in the
  library.
