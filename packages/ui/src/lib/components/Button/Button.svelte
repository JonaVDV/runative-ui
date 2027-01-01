<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes, HTMLAnchorAttributes } from "svelte/elements";
  import type { ButtonSize, ButtonVariant, ConditionalProps } from "../../types";

  interface BaseProps {
    children: Snippet;
    variant?: ButtonVariant;
    size?: ButtonSize;
    as?: "button" | "link";
    disabled?: boolean;
  }

  type Props = ConditionalProps<
    BaseProps,
    "as",
    "link",
    HTMLAnchorAttributes,
    HTMLButtonAttributes
  >;

  let { children, variant = "primary", size, as = "button", disabled, ...rest }: Props = $props();
</script>

<svelte:element
  this={as === "link" ? "a" : "button"}
  {...rest}
  disabled={as === "button" ? disabled : undefined}
  aria-disabled={disabled ? true : undefined}
  tabindex={disabled && as === "link" ? -1 : undefined}
  class={[rest.class, "button"]}
  data-variant={variant}
  data-size={size}
>
  {@render children()}
</svelte:element>

<style>
  @layer runative.components {
    .button {
      appearance: none;
      padding: var(--button-padding, 0);
      border: 0;
      background-color: transparent;
      cursor: pointer;
      display: inline-flex;
      min-width: fit-content;
      align-items: center;
      vertical-align: middle;
      justify-content: center;
    }

    /* ── Variant base ─────────────────────────────────────────────────── */
    .button[data-variant]:not(:where([data-variant="stripped"], [data-variant="none"])) {
      /*
        Fallback order:
        public property -> the default set up internal variants -> a global fallback property
      */
      --_button-tint: var(--button-tint, var(--_button-default-tint, var(--_button-background)));
      --_button-background: var(
        --button-background,
        var(--_button-default-background, var(--color-primary))
      );
      --_button-color: var(--button-color, var(--_button-default-color, var(--color-surface)));
      --_button-border-color: var(
        --button-border-color,
        var(--_button-default-border-color, transparent)
      );
      --_button-border-width: var(--button-border-width, var(--_button-default-border-width, 0px));
      --_button-border-style: var(--button-border-style, solid);
      --_button-font-size: var(--button-font-size, var(--_button-default-font-size, 1rem));
      --_button-font-weight: var(--button-font-weight, 600);
      --_button-padding: var(--button-padding, var(--_button-default-padding, 0.75em 1.5em));
      --_button-border-radius: var(--button-border-radius, 0.375rem);
      --_button-letter-spacing: var(--button-letter-spacing, 0.1ch);
      --_button-width: var(--button-width, var(--_button-default-width, auto));

      /* oklch delta defaults — tunable via --button-hover-l/-c/-h etc. */
      --_button-hover-l: var(
        --button-hover-l,
        var(--_button-default-hover-l, var(--state-hover-l, -0.08))
      );
      --_button-hover-c: var(--button-hover-c, var(--_button-default-hover-c, 0));
      --_button-hover-h: var(--button-hover-h, var(--_button-default-hover-h, 0));
      --_button-hover-alpha: var(--button-hover-alpha, var(--_button-default-hover-alpha, alpha));
      --_button-active-l: var(
        --button-active-l,
        var(--_button-default-active-l, var(--state-active-l, -0.16))
      );
      --_button-active-c: var(--button-active-c, var(--_button-default-active-c, 0));
      --_button-active-h: var(--button-active-h, var(--_button-default-active-h, 0));
      --_button-active-alpha: var(
        --button-active-alpha,
        var(--_button-default-active-alpha, alpha)
      );
      /* prettier-ignore */
      --_button-hover-background: var(
        --button-hover-background,
        oklch(
          from var(--_button-tint)
          calc(l + var(--_button-hover-l))
          calc(c + var(--_button-hover-c))
          calc(h + var(--_button-hover-h))
          / var(--_button-hover-alpha)
        )
      );
      /* prettier-ignore */
      --_button-active-background: var(
        --button-active-background,
        oklch(
          from var(--_button-tint)
          calc(l + var(--_button-active-l))
          calc(c + var(--_button-active-c))
          calc(h + var(--_button-active-h))
          / var(--_button-active-alpha)
        )
      );

      --_button-focus-outline-width: var(
        --button-focus-outline-width,
        var(--focus-outline-width, 3px)
      );
      --_button-focus-outline-color: var(
        --button-focus-outline-color,
        var(--_button-default-focus-outline-color, var(--focus-outline-color, var(--color-outline)))
      );
      --_button-focus-outline-offset: var(
        --button-focus-outline-offset,
        var(--focus-outline-offset, 2px)
      );

      padding: var(--_button-padding);
      border-width: var(--_button-border-width);
      border-style: var(--_button-border-style);
      border-color: var(--_button-border-color);
      border-radius: var(--_button-border-radius);
      font-size: var(--_button-font-size);
      font-weight: var(--_button-font-weight);
      letter-spacing: var(--_button-letter-spacing);
      background-color: var(--_button-background);
      color: var(--_button-color);
      line-height: var(--button-line-height, 1);
      width: var(--_button-width);
      position: relative;

      &:is(:hover, :focus-visible) {
        background-color: var(--_button-hover-background);
        color: var(--button-hover-color, var(--_button-color));
        border-color: var(--button-hover-border-color, var(--_button-border-color));
      }

      &:focus-visible {
        outline: var(--_button-focus-outline-width) solid var(--_button-focus-outline-color);
        outline-offset: var(--_button-focus-outline-offset);
      }

      &:active {
        background-color: var(--_button-active-background);
        color: var(--button-active-color, var(--_button-color));
        border-color: var(--button-active-border-color, var(--_button-border-color));
      }
    }

    .button:disabled,
    .button[aria-disabled="true"] {
      --_button-disabled-opacity: var(--button-disabled-opacity, 0.45);

      opacity: var(--_button-disabled-opacity);
      cursor: not-allowed;
      pointer-events: none;
    }

    /* ── Variants ─────────────────────────────────────────────────────── */
    /* Primary is the base look. */

    .button[data-variant="secondary"] {
      --_button-default-background: color-mix(
        in oklch,
        var(--color-surface),
        var(--color-text) 12%
      );
      --_button-default-color: currentColor;
    }
    /* A transparent background has no colour to derive from: tint instead. */
    .button[data-variant="ghost"],
    .button[data-variant="outline"] {
      --_button-default-background: transparent;
      --_button-default-color: var(--color-primary);
      --_button-default-tint: var(--color-primary);
      --_button-default-hover-l: 0;
      --_button-default-active-l: 0;
      --_button-default-hover-alpha: 10%;
      --_button-default-active-alpha: 18%;
    }
    .button[data-variant="outline"] {
      --_button-default-border-width: 1.5px;
      --_button-default-border-color: var(--color-primary);
    }
    .button[data-variant="danger"] {
      --_button-default-background: var(--color-danger);
      --_button-default-focus-outline-color: var(--color-danger);
    }

    /* em padding scales with font-size; use rem to pin it. */
    .button[data-size="small"] {
      --_button-default-font-size: 0.8125rem;
      --_button-default-padding: 0.5em 1em;
    }
    .button[data-size="large"] {
      --_button-default-font-size: 1.125rem;
      --_button-default-padding: 0.875em 1.75em;
    }
    .button[data-size="icon"] {
      --_button-default-padding: 0;
      --_button-default-width: 2.5rem;
      aspect-ratio: 1;
    }
  }
</style>
