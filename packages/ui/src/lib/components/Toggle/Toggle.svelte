<script lang="ts">
  import type { ToggleSize, ToggleVariant } from "../../types";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { ToggleGroupState } from "../ToggleGroup/togglegroup.svelte";

  interface Props extends Omit<HTMLButtonAttributes, "aria-pressed" | "value"> {
    /** Two-way bindable pressed state. Inside a ToggleGroup the group owns it. */
    pressed?: boolean;
    /** Identifies this toggle inside a ToggleGroup. */
    value?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
  }

  let {
    pressed = $bindable(false),
    value = $bindable(),
    variant = "default",
    size = "md",
    children,
    class: className,
    onclick,
    ...rest
  }: Props = $props();

  const group = ToggleGroupState.get();
  const isPressed = $derived(group && value !== undefined ? group.pressed(value) : pressed);
</script>

<!--
	@component A two-state button (e.g. bold/italic). Native <button> with
	aria-pressed; inside a ToggleGroup the group owns the pressed state.

	@example
		<Toggle bind:pressed>B</Toggle>
-->

<button
  type="button"
  {...rest}
  class={["toggle", className]}
  data-variant={variant}
  data-size={size}
  aria-pressed={isPressed}
  onclick={(e) => {
    if (group && value !== undefined) group.toggle(value);
    else pressed = !pressed;
    onclick?.(e);
  }}
>
  {@render children?.()}
</button>

<style>
  @layer runative.components {
    .toggle {
      display: inline-grid;
      place-items: center;
      grid-auto-flow: column;
      gap: var(--toggle-gap, 0.5em);
      padding: var(--toggle-padding, 0.5em 0.75em);
      font: inherit;
      font-size: var(--toggle-font-size, var(--_toggle-default-font-size, inherit));
      font-weight: var(--toggle-font-weight, var(--fw-medium, 500));
      line-height: 1;
      cursor: pointer;
      border: var(--toggle-border-width, 1px) solid;
      border-radius: var(--toggle-border-radius, var(--radius-2, 0.375rem));
      transition:
        background-color 0.15s,
        border-color 0.15s,
        color 0.15s;
    }

    /* Padding/gap are em-based, so sizing the font scales the whole control. */
    .toggle[data-size="sm"] {
      --_toggle-default-font-size: var(--toggle-font-size-sm, var(--fs-300, 0.875em));
    }
    .toggle[data-size="lg"] {
      --_toggle-default-font-size: var(--toggle-font-size-lg, var(--fs-500, 1.5em));
    }

    .toggle[data-variant] {
      --_toggle-hover-l: var(--toggle-hover-l, var(--state-hover-l, -0.06));
      --_toggle-hover-c: var(--toggle-hover-c, 0);
      --_toggle-hover-h: var(--toggle-hover-h, 0);
      --_toggle-active-l: var(--toggle-active-l, var(--state-active-l, -0.12));
      --_toggle-active-c: var(--toggle-active-c, 0);
      --_toggle-active-h: var(--toggle-active-h, 0);

      --_toggle-background: var(--toggle-background, transparent);
      --_toggle-color: var(--toggle-color, currentColor);
      --_toggle-border-color: var(--toggle-border-color, var(--color-border));
      --_toggle-hover-background: var(
        --toggle-hover-background,
        var(
          --_toggle-default-hover-background,
          oklch(
            from var(--_toggle-background) calc(l + var(--_toggle-hover-l))
              calc(c + var(--_toggle-hover-c)) calc(h + var(--_toggle-hover-h))
          )
        )
      );
      --_toggle-hover-color: var(--toggle-hover-color, var(--_toggle-color));
      --_toggle-hover-border-color: var(--toggle-hover-border-color, var(--_toggle-border-color));
      --_toggle-active-background: var(
        --toggle-active-background,
        var(
          --_toggle-default-active-background,
          oklch(
            from var(--_toggle-background) calc(l + var(--_toggle-active-l))
              calc(c + var(--_toggle-active-c)) calc(h + var(--_toggle-active-h))
          )
        )
      );
      --_toggle-active-color: var(--toggle-active-color, var(--_toggle-color));
      --_toggle-active-border-color: var(--toggle-active-border-color, var(--_toggle-border-color));

      background-color: var(--_toggle-background);
      color: var(--_toggle-color);
      border-color: var(--_toggle-border-color);

      &[aria-pressed="true"] {
        --_toggle-background: var(
          --toggle-pressed-background,
          var(--_toggle-default-pressed-background, var(--color-border))
        );
        --_toggle-color: var(--toggle-pressed-color, var(--toggle-color, currentColor));
        --_toggle-border-color: var(
          --toggle-pressed-border-color,
          var(--toggle-border-color, var(--color-border))
        );
        --_toggle-hover-background: var(
          --toggle-pressed-hover-background,
          oklch(
            from var(--_toggle-background) calc(l + var(--_toggle-hover-l))
              calc(c + var(--_toggle-hover-c)) calc(h + var(--_toggle-hover-h))
          )
        );
        --_toggle-hover-color: var(--toggle-pressed-hover-color, var(--_toggle-color));
        --_toggle-hover-border-color: var(
          --toggle-pressed-hover-border-color,
          var(--_toggle-border-color)
        );
        --_toggle-active-background: var(
          --toggle-pressed-active-background,
          oklch(
            from var(--_toggle-background) calc(l + var(--_toggle-active-l))
              calc(c + var(--_toggle-active-c)) calc(h + var(--_toggle-active-h))
          )
        );
        --_toggle-active-color: var(--toggle-pressed-active-color, var(--_toggle-color));
        --_toggle-active-border-color: var(
          --toggle-pressed-active-border-color,
          var(--_toggle-border-color)
        );
      }

      &:not(:disabled):hover {
        background-color: var(--_toggle-hover-background);
        color: var(--_toggle-hover-color);
        border-color: var(--_toggle-hover-border-color);
      }

      &:not(:disabled):active {
        background-color: var(--_toggle-active-background);
        color: var(--_toggle-active-color);
        border-color: var(--_toggle-active-border-color);
      }

      &:focus-visible {
        outline: var(--toggle-focus-outline-width, var(--focus-outline-width, 3px)) solid
          var(
            --toggle-focus-outline-color,
            color-mix(in oklch, var(--focus-outline-color, var(--color-outline)) 50%, transparent)
          );
        outline-offset: var(--toggle-focus-outline-offset, var(--focus-outline-offset, 0px));
      }

      &:disabled {
        cursor: not-allowed;
        opacity: var(--toggle-disabled-opacity, 0.5);
      }
    }

    /* ── Variants ─────────────────────────────────────────────────────── */
    .toggle[data-variant="default"] {
      --_toggle-default-hover-background: var(--color-surface-muted);
      --_toggle-default-active-background: color-mix(
        in oklch,
        var(--color-surface-muted),
        var(--color-text) 6%
      );
      --_toggle-default-pressed-background: var(--color-border);
    }
  }
</style>
