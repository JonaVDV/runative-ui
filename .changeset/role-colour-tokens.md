---
"@runative/ui": minor
---

Colours are now derived from a small set of role tokens.

The `--clr-*` ramp tokens (`--clr-brand-400`, `--clr-surface-200`, `--clr-text-400`) are replaced by role names. Set a handful of variables and every component follows through inheritance and derivation:

```css
:root {
  --color-primary: oklch(55% 0.19 160deg);
}
```

The full contract is `--color-primary`, `--color-surface`, `--color-text` and `--color-danger` as roots, with `--color-success`, `--color-warning`, `--color-info`, `--color-outline`, `--color-surface-raised`, `--color-surface-muted`, `--color-border` and `--color-text-muted` derived from them. Override any of the derived ones directly if the derivation does not suit.

Tokens ship in `@layer tokens`, declared first, so unlayered consumer CSS wins without `!important`.

**Breaking:** the `--clr-*` tokens are removed, along with their literal fallbacks. Importing `main.css` is now required for components to render sanely.

To theme a region, use `light-dark()` with `color-scheme` rather than redeclaring `--color-surface` on a subtree — the derived tokens substitute once at `:root`, so they do not re-derive further down, but `light-dark()` survives substitution and resolves per element.
