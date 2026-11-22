<script lang="ts">
  import type { Snippet } from "svelte";
  import { getSidebarState } from "./context";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    collapsible?: "icons-only" | "off-canvas" | "none";
    ref?: HTMLElement | null;
  }

  const sidebar = getSidebarState();

  let {
    children,
    header,
    class: className,
    footer,
    collapsible = "icons-only",
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  // Register the collapsible aside so the provider's toggle can detect drawer
  // mode. A `collapsible="none"` panel sharing the provider must not claim it.
  $effect(() => {
    if (collapsible === "none") return;
    sidebar.aside = ref;
    return () => {
      if (sidebar.aside === ref) sidebar.aside = null;
    };
  });
</script>

<aside
  {...rest}
  class={["sidebar", className]}
  bind:this={ref}
  data-collapsible={collapsible}
  data-collapsed={sidebar.collapsed}
  data-open={sidebar.open}
>
  <div class="sidebar-inner">
    {@render header?.()}
    <div class="sidebar-main">
      {@render children?.()}
    </div>
    {@render footer?.()}
  </div>
</aside>
<div class="sidebar-overlay" aria-hidden="true" onclick={() => (sidebar.open = false)}></div>

<style>
  @layer runative.components {
    aside[data-collapsible="off-canvas"] {
      &[data-collapsed="true"] {
        position: fixed;
        inset-block: 0;
        translate: -100% 0;
        visibility: hidden;
      }
    }

    .sidebar-inner {
      display: flex;
      overflow-x: hidden;
      flex-direction: column;
    }

    .sidebar-main {
      /*
  		 * flex: 1 grows this region to fill all leftover height between header
  		 * and footer, which pins the footer to the bottom.
  		 */
      flex: 1;
    }

    /* Icons-only: Minimize to icon width when collapsed */
    aside[data-collapsible="icons-only"] {
      &[data-collapsed="true"] {
        max-width: var(--sidebar-icon-width, 3rem);
        overflow-x: hidden;
      }
    }

    /*
     * Drawer gate: 0px below --sidebar-mobile-breakpoint, 1px above. Same 100cqi
     * basis as the Shell's gate, so both switch at exactly the same width (a media
     * query can't read the knob). Set on the parent because a style query reads
     * the parent; outside a Shell, 100cqi falls back to the viewport.
     */
    @property --_sidebar-gate {
      syntax: "<length>";
      inherits: false;
      initial-value: 1px;
    }

    :global(:has(> aside.sidebar)) {
      --_sidebar-gate: clamp(0px, (100cqi - var(--sidebar-mobile-breakpoint, 48rem)) * 9999, 1px);
    }

    /* The drawer keys on data-open, never data-collapsed: the rail state is a
       desktop preference and must not open the drawer on first paint. */
    @container style(--_sidebar-gate: 0px) {
      aside:not([data-collapsible="none"])[data-collapsible] {
        position: fixed;
        inset-block: 0;
        max-width: var(--sidebar-max-width, 16rem);
        translate: none;
        visibility: visible;
      }

      aside:not([data-collapsible="none"]):not([data-open="true"]) {
        translate: -100% 0;
        visibility: hidden;

        &:dir(rtl) {
          translate: 100% 0;
        }
      }

      aside:not([data-collapsible="none"])[data-open="true"] + .sidebar-overlay {
        display: block;
      }
    }

    aside[data-collapsible="off-canvas"][data-collapsed="true"]:dir(rtl) {
      translate: 100% 0;
    }

    .sidebar-overlay {
      --overlay-background: black;
      --overlay-opacity: 0.5;
      display: none;
      position: fixed;
      inset: 0;

      z-index: var(--sidebar-overlay-z-index, 1);
      background-color: oklch(from var(--overlay-background) l c h / var(--overlay-opacity));
    }

    aside {
      --_sidebar-background: var(--sidebar-background, var(--color-surface-raised));
      --_sidebar-transition-duration: var(--sidebar-transition-duration, 0.3s);
      --_sidebar-transition-easing: var(--sidebar-transition-easing, ease-in-out);
      --_sidebar-transition: var(--_sidebar-transition-duration) var(--_sidebar-transition-easing);
      --popover-trigger-width: 100%;

      display: grid;
      background-color: var(--_sidebar-background);
      /* visibility flips at the end of a hide, so the slide-out still plays while
         the closed drawer drops out of the tab order */
      transition:
        translate var(--_sidebar-transition),
        max-width var(--_sidebar-transition),
        visibility var(--_sidebar-transition);

      position: sticky;
      container: sidebar / inline-size;
      max-width: var(--sidebar-max-width, 16rem);
      /*
      * Must be above the overlay (--sidebar-overlay-z-index, default 1).
  		 * These values are small because .primary-layout uses isolation: isolate,
  		 * scoping them to the layout's own stacking context.
  		 */
      z-index: var(--sidebar-z-index, 2);
      isolation: isolate;
      inset: 0;
      scrollbar-gutter: stable;
      scrollbar-width: thin;
      overflow-y: auto;
      visibility: visible;
      /** we need 100svh here to ensure the sidebar takes up the full height of the viewport, but stays scrollable when the content exceeds the viewport height. This is especially important for mobile devices where the viewport height can change when the address bar shows/hides. */
      height: 100svh;
      anchor-name: --sidebar;
      @media (prefers-reduced-motion: reduce) {
        --_sidebar-transition-duration: 0.01ms;
      }
    }
  }
</style>
