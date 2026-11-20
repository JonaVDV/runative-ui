<script lang="ts">
  import Popover from "$lib/components/Popover/Popover.svelte";
  import { focusgroup } from "$lib/utils/focusgroup.svelte.js";
  import type { ComponentProps } from "svelte";
  import type { Attachment } from "svelte/attachments";
  import { on } from "svelte/events";

  interface Props extends ComponentProps<typeof Popover> {
    position?: string;
    closeOnSelect?: boolean;
  }

  let {
    children: childrenProp,
    trigger: triggerProp,
    position,
    closeOnSelect: shouldCloseOnSelect,
    hasArrow = false,
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  // Move keyboard focus into the menu when it opens, so arrow navigation works
  // immediately. The native popover keeps Esc / light-dismiss for closing.
  function focusFirstItem(event: ToggleEvent) {
    if (event.newState !== "open") return;
    ref?.querySelector<HTMLElement>("button, a[href], input:not([disabled]), [tabindex]")?.focus();
  }

  function closeOnSelect(): Attachment {
    return (element) => {
      const items = element.querySelectorAll("[role=menuitem]");

      for (const item of items) {
        on(item, "click", () => {
          if (item.hasAttribute("commandFor")) return;
          ref?.hidePopover();
        });
      }
    };
  }
</script>

<!--
	The menu's visual surface is the Popover content box. We map a dropdown-named
	API onto the generic --popover-* hooks here, with the same subtle default
	border the submenu uses so the two read as distinct stacked surfaces.
-->
<Popover bind:ref {position} {hasArrow} ontoggle={focusFirstItem} {...rest}>
  {#snippet trigger({ props })}
    {@render triggerProp({
      props,
    })}
  {/snippet}
  <div
    class="dropdown-menu-content | layout"
    role="menu"
    {@attach shouldCloseOnSelect && closeOnSelect()}
    {@attach focusgroup({ behavior: "menu" })}
  >
    {@render childrenProp?.()}
  </div>
</Popover>

<style>
  @layer runative.components {
    .dropdown-menu-content {
      --popover-background: var(--dropdown-menu-background, var(--color-surface));
      --popover-color: var(--dropdown-menu-color, var(--color-text));
      --popover-border: var(
        --dropdown-menu-border,
        1px solid
          color-mix(in oklab, var(--dropdown-menu-color, var(--color-surface)) 18%, transparent)
      );
      --popover-border-radius: var(--dropdown-menu-border-radius, 1rem);
      --popover-padding: var(--dropdown-menu-padding, 0px);
    }

    .dropdown-menu-content :global(:where(svg)) {
      width: var(--icon-size);
      flex-shrink: 0;
      aspect-ratio: 1/1;
    }
  }
</style>
