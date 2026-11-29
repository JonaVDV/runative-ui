<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type CssProps =
    | "--separator-margin"
    | "--separator-color"
    | "--separator-thickness"
    | "--separator-length";

  type Props = Omit<HTMLAttributes<HTMLHRElement>, "children"> & {
    orientation?: "horizontal" | "vertical";
  } & {
    [K in CssProps]?: string;
  };

  let { orientation = "horizontal", class: className, ...rest }: Props = $props();
</script>

<hr {...rest} aria-orientation={orientation} data-orientation={orientation} class={className} />

<style>
  @layer runative.components {
    hr {
      margin-block: var(--separator-margin);
      border: 0;
      border-block-width: 1px;
      border-inline-start: var(--separator-thickness, 1px) solid
        var(--separator-color, var(--color-text-muted));
    }

    hr[data-orientation="vertical"] {
      writing-mode: vertical-rl;
      border-inline: var(--separator-thickness, 1px) solid
        var(--separator-color, var(--color-text-muted));
      block-size: var(--separator-length, 100%);
    }
  }
</style>
