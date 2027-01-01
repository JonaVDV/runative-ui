<script lang="ts">
  import type { BadgeVariant } from "../../types";
  import type { HTMLAttributes } from "svelte/elements";

  interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
  }

  let { children, variant = "default", class: className, ...rest }: BadgeProps = $props();
</script>

<span class={["badge", className]} data-variant={variant} {...rest}>
  {@render children?.()}
</span>

<style>
  @layer runative.components {
    .badge {
      --_badge-color: var(--badge-color, var(--_badge-default-color, var(--color-text)));
      display: inline-grid;
      align-items: center;
      gap: var(--badge-gap, 0.5em);
      padding: var(--badge-padding, 0.25em 0.75em);
      font-size: var(--badge-font-size, var(--fs-300, 0.875em));
      font-weight: var(--badge-font-weight, var(--fw-medium, 500));
      letter-spacing: var(--badge-letter-spacing, 0.05em);
      text-transform: var(--badge-text-transform, uppercase);
      border: var(--badge-border-width, 0) var(--badge-border-style, solid)
        var(--_badge-border-color, currentColor);
      color: var(--_badge-color);
      background-color: var(
        --badge-background,
        var(--_badge-default-background, var(--color-border))
      );
      border-radius: var(--badge-border-radius, 100vw);
      line-height: 1;
      grid-auto-flow: column;
      white-space: nowrap;
    }

    .badge[data-variant] {
      --_badge-background-alpha: var(--badge-background-alpha, 15%);
      --_badge-border-alpha: var(--badge-border-alpha, 50%);
      --_badge-border-color: var(
        --badge-border-color,
        oklch(from var(--_badge-color) l c h / var(--_badge-border-alpha))
      );
      background-color: var(
        --badge-background,
        var(
          --_badge-default-background,
          oklch(from var(--_badge-color) l c h / var(--_badge-background-alpha))
        )
      );
    }

    /* ── Variants ─────────────────────────────────────────────────────── */

    .badge[data-variant="default"] {
      --_badge-default-background: var(--color-border);
    }
    .badge[data-variant="success"] {
      --_badge-default-color: var(--color-success);
    }
    .badge[data-variant="warning"] {
      --_badge-default-color: var(--color-warning);
    }
    .badge[data-variant="danger"] {
      --_badge-default-color: var(--color-danger);
    }
    .badge[data-variant="info"] {
      --_badge-default-color: var(--color-info);
    }
  }
</style>
