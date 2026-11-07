<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes, HTMLAnchorAttributes } from "svelte/elements";
  import { type ConditionalProps } from "../../types";

  /**
   * Edit this type to add more variants
   */
  type ButtonVariant =
    | "stripped"
    | "primary"
    | "secondary"
    | "ghost"
    | "outline"
    | "danger"
    | (string & {});
  type ButtonSize = "icon" | "small" | "large" | (string & {});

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
    /* ── Variant base ─────────────────────────────────────────────────── */
    /* Defaults are the primary look; variants only override the public hooks.
       Stripped opts out entirely, or it would pick up the derived hover fill. */
    .button[data-variant]:not([data-variant="stripped"]) {
      --_button-background: var(--button-background, var(--color-primary));
      --_button-color: var(--button-color, var(--color-surface));
      --_button-border-color: var(--button-border-color, transparent);
      --_button-font-size: var(--button-font-size, 1rem);
      --_button-font-weight: var(--button-font-weight, 600);
      --_button-padding: var(--button-padding, 0.75em 1.5em);
      --_button-border-radius: var(--button-border-radius, 0.375rem);
      --_button-letter-spacing: var(--button-letter-spacing, 0.1ch);

      /* oklch delta defaults — tunable per variant via --button-hover-l/-c/-h etc. */
      --_button-hover-l: var(--button-hover-l, -0.08);
      --_button-hover-c: var(--button-hover-c, 0);
      --_button-hover-h: var(--button-hover-h, 0);
      --_button-active-l: var(--button-active-l, -0.16);
      --_button-active-c: var(--button-active-c, 0);
      --_button-active-h: var(--button-active-h, 0);

      padding: var(--_button-padding);
      border: var(--button-border, 0);
      border-color: var(--_button-border-color);
      border-radius: var(--_button-border-radius);
      font-size: var(--_button-font-size);
      font-weight: var(--_button-font-weight);
      letter-spacing: var(--_button-letter-spacing);
      background-color: var(--_button-background);
      color: var(--_button-color);
      line-height: var(--button-line-height, 1);
      width: var(--button-width, auto);
      position: relative;

      /* Pick black or white against whatever background is set. The surface
         fallback only covers browsers without contrast-color(). */
      @supports (color: contrast-color(red)) {
        --_button-color: var(--button-color, contrast-color(var(--_button-background)));
      }

      &:is(:hover, :focus-visible) {
        background-color: var(
          --button-hover-background,
          oklch(
            from var(--_button-background) calc(l + var(--_button-hover-l))
              calc(c + var(--_button-hover-c)) calc(h + var(--_button-hover-h))
          )
        );
        color: var(--button-hover-color, var(--_button-color));
        border-color: var(--button-hover-border-color, var(--_button-border-color));
      }

      &:active {
        background-color: var(
          --button-active-background,
          oklch(
            from var(--_button-background) calc(l + var(--_button-active-l))
              calc(c + var(--_button-active-c)) calc(h + var(--_button-active-h))
          )
        );
        color: var(--button-active-color, var(--_button-color));
        border-color: var(--button-active-border-color, var(--_button-border-color));
      }
    }

    /* ── Disabled state ───────────────────────────────────────────────── */
    .button:disabled,
    .button[aria-disabled="true"] {
      --_button-disabled-opacity: var(--button-disabled-opacity, 0.45);

      opacity: var(--_button-disabled-opacity);
      cursor: not-allowed;
      pointer-events: none;
    }

    /* ── Reset / stripped ─────────────────────────────────────────────── */
    .button,
    .button[data-variant="stripped"] {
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
  }
</style>
