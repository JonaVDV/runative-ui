---
"@runative/ui": patch
---

`Table` now passes its attributes (`class`, `id`, `data-*`, …) through to the `<table>`, and only sets `aria-describedby` on its scroll region when there is a caption to point at.
