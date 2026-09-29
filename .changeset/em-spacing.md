---
"@runative/ui": minor
---

Component-internal spacing is now `em` instead of `rem`.

Every `padding`, `gap` and `margin` default inside a component — about 240 sites
— now scales with that component's own `font-size`. Set `--badge-font-size` and
the badge's padding follows. No token involved: component internals stay
self-contained and work with `tokens.css` left out entirely.

This is what makes fluid type work on the box rather than only the glyphs.
`fluid-type.css` sets `--fs-*` and `.fluid`, never the root `font-size`, so `rem`
never tracked the viewport at all. A `Badge` at 400px vs 1600px went 12px → 14px
of type while its padding stayed frozen, so the box tightened as the type grew.
It now scales with it.

Dimensions stay in `rem` — sizes, widths, heights, border radii, outline offsets
and the sidebar's collapse animation are geometry, not rhythm, and should not
track text. Layout spacing between components (`--minimum-content-padding`,
`--stack-gap`) falls back through the new `--space-*` scale.

To pin any of it, override the hook with a `rem` value:

```css
:root {
  --button-padding: 0.75rem 1.5rem;
}
```

Also fixes two `--fs-300` reads in `Command` and `ComboboxGroup` that still had
`rem` fallbacks — and `ComboboxGroup`'s was `0.75rem`, the wrong step.
