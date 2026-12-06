<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import ButtonGroup from "../ButtonGroup/ButtonGroup.svelte";
  import { ToggleGroupState } from "./togglegroup.svelte";
  import { focusgroup } from "$lib/utils/focusgroup.svelte";
  import type { ToggleGroupVariant } from "../../types";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Bindable: string[] when multiple, string ("" = none) otherwise. */
    value?: string | string[];
    multiple?: boolean;
    variant?: ToggleGroupVariant;
    orientation?: "horizontal" | "vertical";
    loopFocus?: boolean;
    children?: Snippet;
  }

  let {
    value = $bindable(),
    multiple = true,
    variant = "default",
    orientation = "horizontal",
    loopFocus = true,
    children,
    class: className,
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

<ButtonGroup
  {...rest}
  {orientation}
  class={["toggle-group", className]}
  data-variant={variant}
  {@attach focusgroup({
    behavior: "toolbar",
    axis: orientation === "horizontal" ? "inline" : "block",
    memory: true,
    wrap: loopFocus ? "wrap" : "nowrap",
  })}
>
  {@render children?.()}
</ButtonGroup>
