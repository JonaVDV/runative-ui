<script lang="ts">
  import type { ClassValue } from "svelte/elements";

  type CssProps = "--separator-margin" | "--separator-color" | "--separator-thickness";

  type Props = {
    orientation?: "horizontal" | "vertical";
    class?: ClassValue;
  } & {
    [K in CssProps]?: string;
  };

  let { orientation = "horizontal", class: className }: Props = $props();
</script>

<!-- 
	@component Separator
	
	A simple separator component that can be used to separate content. It can be used in both horizontal and vertical orientations. The appearance of the separator can be customized using CSS variables.
-->

<hr aria-orientation={orientation} data-orientation={orientation} class={className} />

<style>
  @layer runative.components {
    hr {
      margin-block: var(--separator-margin);
      border: none;
      border-block-start: var(--separator-thickness, 1px) solid
        var(--separator-color, var(--color-text-muted));
    }

    hr[data-orientation="vertical"] {
      writing-mode: vertical-rl;
      /* This is a fix to make sure that the seperator stretches to the full height of its container. */
      /*  This will eventually be replaced with height: stretch; once that is supported in all browsers. */
      height: 100%;
    }
  }
</style>
