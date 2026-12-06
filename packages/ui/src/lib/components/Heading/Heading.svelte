<script module lang="ts">
  export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
</script>

<script lang="ts">
  import type { HeadingVariant } from "../../types";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    /** Semantic level to render (h1–h6). Drives document outline and AT. */
    level?: HeadingLevel;
    /**
     * Visual variant. Defaults to `level`, so size and semantics stay grouped.
     * Set it to a different level (e.g. `level="h1" variant="h3"`) to decouple
     * the look from the outline, or `"none"` for base styling only.
     */
    variant?: HeadingVariant;
  }

  let { level = "h2", variant = level, children, class: className, ...rest }: Props = $props();
</script>

<svelte:element
  this={level}
  class={["heading", className]}
  data-variant={variant === "none" ? undefined : variant}
  {...rest}
>
  {@render children?.()}
</svelte:element>

<style>
  @layer runative.components {
    .heading {
      /* Read public vars with a fallback; variants set them per size. Nothing is
  		   written to a public var here, so consumer overrides never leak. */
      font-family: var(--heading-font-family, var(--ff-headings, inherit));
      font-size: var(--heading-font-size, var(--fs-700, 3em));
      font-weight: var(--heading-font-weight, var(--fw-bold, 700));
      line-height: var(--heading-line-height, 1.1);
      letter-spacing: var(--heading-letter-spacing, normal);
      text-transform: var(--heading-text-transform, none);
      color: var(--heading-color, inherit);
      text-wrap: var(--heading-text-wrap, balance);
      margin: 0;
    }

    /* ── Variants ─────────────────────────────────────────────────────── */

    .heading[data-variant="h1"] {
      --heading-font-size: var(--fs-800, 4.25em);
      --heading-font-weight: var(--fw-extra-bold, 800);
    }
    .heading[data-variant="h2"] {
      --heading-font-size: var(--fs-700, 3em);
    }
    .heading[data-variant="h3"] {
      --heading-font-size: var(--fs-600, 2.125em);
    }
    .heading[data-variant="h4"] {
      --heading-font-size: var(--fs-500, 1.5em);
    }
    .heading[data-variant="h5"] {
      --heading-font-size: var(--fs-400, 1em);
    }
    .heading[data-variant="h6"] {
      --heading-font-size: var(--fs-300, 0.875em);
      --heading-letter-spacing: 0.05em;
      --heading-text-transform: uppercase;
    }
  }
</style>
