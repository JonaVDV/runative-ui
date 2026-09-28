---
"@runative/ui": minor
---

Adds a `--space-1` … `--space-7` scale on a 0.25rem grid (`0.25 / 0.5 / 0.75 / 1
/ 1.5 / 2 / 3rem`), in the `tokens` layer so an unlayered declaration of your own
overrides it. It covers 79% of the spacing values the library already used.

Also fixes `Badge`, which read `var(--space-1)` — a token that was never defined.
It only rendered correctly because `styles/variants/badge.css` happened to set
`--badge-gap` on `:root`; ejecting that file and dropping the line collapsed the
gap to zero. The fallback is now `0.5em`, matching the preset.
