<script lang="ts" generics="TAs extends keyof SvelteHTMLElements & (string & {}) = 'p'">
  import type { SvelteHTMLElements } from "svelte/elements";
  import type { TextVariant } from "../../types";

  type TextProps = SvelteHTMLElements[TAs] & {
    /** The element to render. Drives semantics; the browser announces it. */
    as?: TAs;
    /**
     * The visual variant. Defaults to `as`, so element and appearance stay
     * grouped. Pass `"none"` for base typography with no variant styling.
     */
    variant?: TextVariant;
  };

  let {
    as = "p" as TAs,
    variant = as as TextVariant,
    children,
    class: className,
    ...rest
  }: TextProps = $props();
</script>

<svelte:element
  this={as}
  class={["text", className]}
  data-variant={variant === "none" ? undefined : variant}
  {...rest}
>
  {@render children?.()}
</svelte:element>

<style>
  @layer runative.components {
    .text {
      /* Normalise weight and style so `variant="none"` reads as true base on any
  		   element (including <strong>/<em>); variants re-add what they need. */
      font-family: var(--text-font-family, inherit);
      font-size: var(--text-font-size, var(--_text-default-font-size, inherit));
      font-weight: var(--text-font-weight, var(--_text-default-font-weight, inherit));
      font-style: var(--text-font-style, var(--_text-default-font-style, inherit));
      line-height: var(--text-line-height, var(--_text-default-line-height, inherit));
      letter-spacing: var(--text-letter-spacing, inherit);
      color: var(--text-color, var(--_text-default-color, currentColor));
      text-wrap: var(--text-wrap, pretty);
      margin: 0;
    }

    /* ── Variants ─────────────────────────────────────────────────────── */

    .text[data-variant~="strong"] {
      --_text-default-font-weight: var(--fw-bold, 700);
    }
    .text[data-variant~="em"] {
      --_text-default-font-style: italic;
    }
    .text[data-variant~="small"] {
      --_text-default-font-size: var(--fs-300, 0.875em);
      --_text-default-color: var(--color-text-muted);
    }
    .text[data-variant~="lead"] {
      --_text-default-font-size: var(--fs-500, 1.5em);
      --_text-default-line-height: 1.4;
      --_text-default-color: var(--color-text-muted);
    }
    .text[data-variant~="label"] {
      --_text-default-font-size: var(--fs-300, 0.875em);
      --_text-default-font-weight: var(--fw-medium, 500);
    }
    .text[data-variant~="muted"] {
      --_text-default-color: var(--color-text-muted);
    }
  }
</style>
