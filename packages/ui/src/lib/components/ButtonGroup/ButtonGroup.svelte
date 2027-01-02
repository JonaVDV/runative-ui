<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet;
    orientation?: "horizontal" | "vertical";
  }

  let { children, orientation = "horizontal", class: className, ...rest }: Props = $props();
</script>

<!-- role=group doesn't support aria-orientation, so orientation is styling only -->
<div {...rest} class={["button-group", className]} role="group" data-orientation={orientation}>
  {@render children?.()}
</div>

<style>
  @layer runative.components {
    .button-group {
      --_button-group-radius: var(--button-group-border-radius, 0.5rem);
      --_button-group-border-width: var(
        --button-group-border-width,
        var(--_button-group-default-border-width, 1px)
      );
      display: flex;
      align-items: stretch;
      width: fit-content;

      &[data-orientation="vertical"] {
        flex-direction: column;
      }

      /* A group of groups: the inner groups join, the outer one spaces them. */
      &:has(> :global(.button-group)) {
        gap: var(--button-group-gap, 0.5rem);
      }
    }

    .button-group > :global(:not([popover], hr, .button-group)) {
      /* Only the first item keeps its start corners, only the last its end corners. */
      --_button-group-start-radius: var(
        --button-group-inner-radius,
        var(--_button-group-default-inner-radius, 0px)
      );
      --_button-group-end-radius: var(
        --button-group-inner-radius,
        var(--_button-group-default-inner-radius, 0px)
      );

      /* top-left top-right bottom-right bottom-left */
      --_button-group-item-radius: var(--_button-group-start-radius) var(--_button-group-end-radius)
        var(--_button-group-end-radius) var(--_button-group-start-radius);

      --button-border-radius: var(--_button-group-item-radius);
      --input-border-radius: var(--_button-group-item-radius);
      --input-group-border-radius: var(--_button-group-item-radius);
      --select-border-radius: var(--_button-group-item-radius);
      --toggle-border-radius: var(--_button-group-item-radius);
      position: relative;

      &:is(:hover, :focus-visible, :focus-within) {
        z-index: 1;
      }
    }

    .button-group > :global(:nth-child(1 of :not([popover], hr, .button-group))) {
      --_button-group-start-radius: var(--_button-group-radius);
    }

    .button-group > :global(:nth-last-child(1 of :not([popover], hr, .button-group))) {
      --_button-group-end-radius: var(--_button-group-radius);
    }

    /* Collapse double borders by overlapping; hover/focus raises the item above.
       Items after a separator are skipped, as they would cover it. */
    .button-group
      > :global(
        :not([popover], hr, .button-group):not(:where(:nth-child(1 of :not([popover], hr)), hr + *))
      ) {
      margin-inline-start: calc(-1 * var(--_button-group-border-width));
    }

    .button-group[data-orientation="vertical"] > :global(:not([popover], hr, .button-group)) {
      --_button-group-item-radius: var(--_button-group-start-radius)
        var(--_button-group-start-radius) var(--_button-group-end-radius)
        var(--_button-group-end-radius);
      margin-inline-start: 0;

      &:not(:nth-child(1 of :not([popover], hr)), hr + *) {
        margin-block-start: calc(-1 * var(--_button-group-border-width));
      }
    }

    .button-group[data-orientation="horizontal"]:dir(rtl)
      > :global(:not([popover], hr, .button-group)) {
      --_button-group-item-radius: var(--_button-group-end-radius) var(--_button-group-start-radius)
        var(--_button-group-start-radius) var(--_button-group-end-radius);
    }

    .button-group > :global(hr) {
      --separator-length: auto;
      --separator-margin: 0;
      margin: 0;
      align-self: stretch;
    }
  }
</style>
