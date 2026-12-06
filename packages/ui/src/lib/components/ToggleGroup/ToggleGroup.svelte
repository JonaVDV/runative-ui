<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import ButtonGroup from "../ButtonGroup/ButtonGroup.svelte";
  import { ToggleGroupState } from "./togglegroup.svelte";
  import { focusgroup } from "$lib/utils/focusgroup.svelte";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Bindable: string[] when multiple, string ("" = none) otherwise. */
    value?: string | string[];
    multiple?: boolean;
    orientation?: "horizontal" | "vertical";
    loopFocus?: boolean;
    children?: Snippet;
  }

  let {
    value = $bindable(),
    multiple = true,
    orientation = "horizontal",
    loopFocus = true,
    children,
    ...rest
  }: Props = $props();

  ToggleGroupState.create({
    get value() {
      return value ?? (multiple ? [] : "");
    },
    set value(v) {
      value = v;
    },
    get multiple() {
      return multiple;
    },
  });
</script>

<div class="toggle-group">
  <ButtonGroup
    {...rest}
    {orientation}
    {@attach focusgroup({
      behavior: "toolbar",
      axis: orientation === "horizontal" ? "inline" : "block",
      memory: true,
      wrap: loopFocus ? "wrap" : "nowrap",
    })}
  >
    {@render children?.()}
  </ButtonGroup>
</div>

<style>
  @layer runative.components {
    .toggle-group {
      display: contents;
    }

    @container style(--toggle-group-variant: segmented) {
      .toggle-group > :global(.button-group) {
        --button-group-border-radius: var(--toggle-group-item-radius, 0.375rem);
        --button-group-inner-radius: var(--toggle-group-item-radius, 0.375rem);
        --button-group-border-width: 0px;
        gap: var(--toggle-group-gap, 0.125rem);
        padding: var(--toggle-group-padding, 0.125rem);
        border: var(--toggle-group-border-width, 1px) solid
          var(--toggle-group-border-color, var(--color-border));
        border-radius: var(--toggle-group-border-radius, 0.5rem);
        background: var(--toggle-group-background, var(--color-surface-muted));
      }

      .toggle-group > :global(.button-group > .toggle) {
        --toggle-border-width: 0px;
        --toggle-hover-background: transparent;
        --toggle-pressed-background: var(--toggle-group-pressed-background, var(--color-surface));
      }
    }
  }
</style>
