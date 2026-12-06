---
"@runative/ui": minor
---

The library no longer picks your typography.

**`styles/base.css` is gone.** It set `font-family`, `font-size` and
`line-height` on `body` — visual design on an element the library does not own,
and it named a Lexend stack whose `@font-face` is deliberately not shipped. Body
typography is the consumer's. The `base` layer stays in the layer order as an
empty slot for your own element defaults.

**The library no longer ships scales or fonts.** `tokens.css` now holds only the
colour contract the components read. The `--fw-*`, `--space-*`, `--radius-*`
and `--ff-*` scales and the Lexend `fonts.css` were Storybook showcase material;
every component read of them has a literal fallback, so define your own scales
if you want them.

**`styles/fluid-type.css` is now genuinely optional.** Ten sites read `--fs-*`
with no fallback, so dropping the file used to collapse `Heading` to body size
and shrink `Badge`, `Toggle`, `Select` and `Combobox` to the wrong scale. Every
read now has an em-relative fallback (`var(--fs-700, 3em)`), so skipping the
import leaves the type static rather than broken — and the fallbacks scale with
whatever base size you set, instead of pinning to a rem the library chose.

If you relied on the old defaults, set the font yourself:

```css
body {
  font-family: system-ui, sans-serif;
  font-size: var(--fs-400);
  line-height: 1.5;
}
```
