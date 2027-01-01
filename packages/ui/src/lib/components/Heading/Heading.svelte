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
      /* public hook → variant default → base. Variants write only
         --_heading-default-*, so consumer overrides on ancestors still win. */
      font-family: var(--heading-font-family, var(--ff-headings, inherit));
      font-size: var(--heading-font-size, var(--_heading-default-font-size, var(--fs-700, 3em)));
      font-weight: var(
        --heading-font-weight,
        var(--_heading-default-font-weight, var(--fw-bold, 700))
      );
      line-height: var(--heading-line-height, 1.1);
      letter-spacing: var(--heading-letter-spacing, var(--_heading-default-letter-spacing, normal));
      text-transform: var(--heading-text-transform, var(--_heading-default-text-transform, none));
      color: var(--heading-color, inherit);
      text-wrap: var(--heading-text-wrap, balance);
      margin: 0;
    }

    /* ── Variants ─────────────────────────────────────────────────────── */

    .heading[data-variant="h1"] {
      --_heading-default-font-size: var(--fs-800, 4.25em);
      --_heading-default-font-weight: var(--fw-extra-bold, 800);
    }
    .heading[data-variant="h2"] {
      --_heading-default-font-size: var(--fs-700, 3em);
    }
    .heading[data-variant="h3"] {
      --_heading-default-font-size: var(--fs-600, 2.125em);
    }
    .heading[data-variant="h4"] {
      --_heading-default-font-size: var(--fs-500, 1.5em);
    }
    .heading[data-variant="h5"] {
      --_heading-default-font-size: var(--fs-400, 1em);
    }
    .heading[data-variant="h6"] {
      --_heading-default-font-size: var(--fs-300, 0.875em);
      --_heading-default-letter-spacing: 0.05em;
      --_heading-default-text-transform: uppercase;
    }
  }
</style>
