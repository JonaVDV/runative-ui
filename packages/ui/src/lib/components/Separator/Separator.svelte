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
      --_separator-border: var(--separator-thickness, 1px) solid
        var(--separator-color, var(--color-text-muted));
      margin: 0;
      border: 0;
    }

    hr[data-orientation="horizontal"] {
      margin-block: var(--separator-margin);
      border-block-start: var(--_separator-border);
    }

    hr[data-orientation="vertical"] {
      margin-inline: var(--separator-margin);
      border-inline-start: var(--_separator-border);
      block-size: var(--separator-length, 100%);
    }
  }
</style>
