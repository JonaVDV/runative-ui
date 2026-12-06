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
      font-size: var(--toggle-font-size, inherit);
      font-weight: var(--toggle-font-weight, var(--fw-medium));
      line-height: 1;
      cursor: pointer;
      border: var(--toggle-border-width, 1px) solid var(--toggle-border-color, var(--color-border));
      border-radius: var(--toggle-border-radius, var(--radius-2));
      color: var(--toggle-color, inherit);
      background-color: var(--_toggle-background, var(--toggle-background, transparent));
      transition:
        background-color 0.15s,
        color 0.15s;
    }

    /* Padding/gap are em-based, so sizing the font scales the whole control. */
    .toggle[data-size="sm"] {
      --toggle-font-size: var(--toggle-font-size-sm, var(--fs-300, 0.875em));
    }
    .toggle[data-size="lg"] {
      --toggle-font-size: var(--toggle-font-size-lg, var(--fs-500, 1.5em));
    }

    .toggle[data-variant] {
      /* layer 1: pressed fill color; pressed-hover derived from it in oklch */
      --_toggle-pressed-background: var(--toggle-pressed-background, var(--color-border));
      --_toggle-active-l: var(--toggle-active-l, -0.06);

      &:not(:disabled):hover {
        --_toggle-background: var(--toggle-hover-background, var(--color-surface-muted));
      }

      &:focus-visible {
        outline: var(--toggle-focus-outline-width, var(--focus-outline-width, 3px)) solid
          var(
            --toggle-focus-outline-color,
            color-mix(in oklch, var(--focus-outline-color, var(--color-outline)) 50%, transparent)
          );
        outline-offset: var(--toggle-focus-outline-offset, 0px);
      }

      &[aria-pressed="true"] {
        --_toggle-background: var(--_toggle-pressed-background);
        color: var(--toggle-pressed-color, inherit);

        &:not(:disabled):hover {
          --_toggle-background: oklch(
            from var(--_toggle-pressed-background) calc(l + var(--_toggle-active-l)) c h
          );
        }
      }

      &:disabled {
        cursor: not-allowed;
        opacity: var(--toggle-disabled-opacity, 0.5);
      }
    }
  }
</style>
