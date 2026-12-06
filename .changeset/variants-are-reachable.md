---
"@runative/ui": minor
---

Stock variants live inside their components.

Each component's `<style>` now carries its own variants, scoped to it
(`.button[data-variant="ghost"]`), so you only ship the variants of the
components you import. `styles/variants/`, `styles/variants.css` and the
`eject` command are gone.

- Add a variant: augment the registry (`interface ButtonVariants { pill: true }`)
  and write `.button[data-variant="pill"] { --button-border-radius: 999px; }`.
- Restyle a stock one: every variant sits in `@layer runative.components`, so
  an unlayered rule in your own CSS wins without `!important`.
- Variant selectors no longer collide: `[data-variant="default"]` used to
  style Toggle, Badge and Alert at once.

Defaults that used to be set on `:root` by the variant files are now the
components' own fallbacks, so they look the same without any global CSS.

Also fixes: `Card` fell back to a literal `white` instead of
`--color-surface-raised`, so it stayed white inside a `color-scheme: dark`
region while its text went light. It was the last literal colour fallback in
the library.
