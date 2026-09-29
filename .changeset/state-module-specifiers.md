---
"@runative/ui": patch
---

Fixes `Command`, and a latent version of the same bug in `Tabs`, `Tooltip` and
`HoverCard`.

The `.svelte.ts` state modules were imported without an extension
(`from "./command.svelte"`). `svelte-package` rewrites those to `.js` only
sometimes, so the built output disagreed with itself: `CommandInput` resolved
`./command.svelte.js` while `Command`, `CommandGroup`, `CommandItem` and
`index.js` resolved `./command.svelte`. Two module instances, two separate
`createContext()` keys — so the context `Command` set was not the one
`CommandInput` read.

The effect was worse than a broken component. `CommandInput` threw
`missing_context` during hydration, which aborted hydration for the **entire
page**, blanking every other component on it. It only reproduced in a real
SSR'd app; Storybook never hydrates server markup, so it looked fine there.

`Tabs` had the same split across `./tabs.svelte`, and `Tooltip`/`HoverCard`
across `$lib/utils/interest.svelte`. Every state-module import is now explicit
about the `.js` extension, matching what `Combobox` already did.
