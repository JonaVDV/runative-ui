<script lang="ts">
  import SidebarProvider from "$lib/components/Sidebar/SidebarProvider.svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    modules?: ("content" | "sidebar" | "panel" | "header")[];
    header?: Snippet<
      [
        {
          toggleSidebar: () => void;
        },
      ]
    >;
    sidebar?: Snippet;
    /**
     * A second sidebar in its own track between the sidebar and the content
     * (e.g. project navigation). Wrap it in its own `Sidebar.Provider` — the
     * Shell only gives it a track, the panel owns its collapsed state.
     */
    panel?: Snippet;
    children?: Snippet;
    /** Collapsed state of the Shell's sidebar. Bind it to persist the value. */
    collapsed?: boolean;
  }

  let {
    modules = ["content"],
    sidebar,
    panel,
    children,
    header,
    collapsed = $bindable(false),
    ...rest
  }: Props = $props();

  let provider: SidebarProvider;
  // via the provider: below the breakpoint this opens the drawer instead
  const toggleSidebar = () => provider.toggle();
</script>

<SidebarProvider bind:this={provider} bind:collapsed>
  <div
    {...rest}
    class={[
      {
        "primary-layout": true,
        "with-sidebar": modules.includes("sidebar"),
        "with-panel": modules.includes("panel"),
        "with-header": modules.includes("header"),
      },
      rest.class,
    ]}
    data-sidebar-collapsed={collapsed}
  >
    {#if modules.includes("header")}
      {@render header?.({
        toggleSidebar,
      })}
    {/if}
    {#if !modules.includes("sidebar") && !modules.includes("content")}
      {@render children?.()}
    {/if}
    {#if modules.includes("sidebar")}
      {@render sidebar?.()}
    {/if}
    {#if modules.includes("panel")}
      {@render panel?.()}
    {/if}
    {#if modules.includes("content")}
      {@render children?.()}
    {/if}
  </div>
</SidebarProvider>

<style>
  @layer runative.components {
    /*
     * Layers onto the shared grid engine in styles/layout.css: a container-query
     * context, leading tracks for the sidebar and panel, and a content track that
     * subtracts them. Line names, breakout helpers and child placement all come
     * from layout.css and are not repeated here.
     *
     * Knobs: --sidebar-max-width, --sidebar-icons-only-width, --panel-max-width,
     * --sidebar-mobile-breakpoint, --sidebar-transition-duration/-easing, plus
     * anything layout.css accepts.
     *
     * New track: add a --_shell-<name>-width defaulting to 0px, include it in
     * --_shell-asides, and give it a track + line names below. 0px collapses the
     * track, so the template is declared once and never varies.
     */
    .primary-layout {
      --_shell-breakpoint: var(--sidebar-mobile-breakpoint, 48rem);
      --_shell-sidebar-max: var(--sidebar-max-width, 16rem);
      --_shell-sidebar-icon: var(--sidebar-icons-only-width, 3rem);
      --_shell-panel-max: var(--panel-max-width, 14.5rem);

      /* Boolean gate in pure CSS: 0 below the breakpoint, 100cqi above it. Clamping
         the sidebar widths against it keeps the Shell media-query free. */
      --_shell-gate: min(max(0px, (100cqi - var(--_shell-breakpoint)) * 9999), 100cqi);
      --_shell-sidebar-expanded: min(var(--_shell-sidebar-max), var(--_shell-gate));
      --_shell-sidebar-collapsed: min(var(--_shell-sidebar-icon), var(--_shell-gate));

      /* Reserved width per leading track — 0 unless a module opts in below. */
      --_shell-sidebar-width: 0px;
      --_shell-panel-width: 0px;
      --_shell-asides: calc(var(--_shell-sidebar-width) + var(--_shell-panel-width));

      /* fit-content, not minmax(0, <length>): grid grows a length-capped track into
         free space even when empty. A closed off-canvas panel is position: fixed,
         contributing no content, so fit-content lets the track collapse. */
      --_shell-panel-track: fit-content(var(--_shell-panel-width));

      /* layout.css measures content against 100%, which includes the leading
         tracks — subtract them, and never go negative. */
      --_layout-content: min(
        var(--content-max-width, 65ch),
        max(0px, calc(100cqi - var(--_shell-asides) - var(--_layout-padding) * 2))
      );

      /* prettier-ignore */
      grid-template-columns:
        [sidebar-start] minmax(0px, var(--_shell-sidebar-width))
        [sidebar-end panel-start] var(--_shell-panel-track)
        [panel-end full-width-start]
          var(--_layout-full)
            [content-start] var(--_layout-content) [content-end]
          var(--_layout-full)
        [full-width-end];

      min-block-size: 100svh;
      container: primary-layout / inline-size;
      grid-template-rows: min-content 1fr;
      /* Sidebar/overlay/content z-indexes compete only with each other, so the app
         just has to stack the Shell itself above its modals and toasts. */
      isolation: isolate;

      transition: --_shell-sidebar-width var(--sidebar-transition-duration, 0.3s)
        var(--sidebar-transition-easing, ease-in-out);

      @media (prefers-reduced-motion: reduce) {
        transition-duration: 0.01ms;
      }
    }

    /* Registered so the width — and with it the whole grid — can be animated. */
    @property --_shell-sidebar-width {
      syntax: "<length>";
      inherits: false;
      initial-value: 0px;
    }

    .with-sidebar {
      --_shell-sidebar-width: var(--_shell-sidebar-expanded);
    }

    .with-sidebar[data-sidebar-collapsed="true"] {
      --_shell-sidebar-width: var(--_shell-sidebar-collapsed);
    }

    /* A closed off-canvas sidebar is fully off screen, so it keeps no rail track. */
    .with-sidebar:has(
      > :global(aside[data-collapsible="off-canvas"]),
      > :global(svelte-css-wrapper > aside[data-collapsible="off-canvas"])
    ) {
      --_shell-sidebar-collapsed: 0px;
    }

    /* ponytail: reserves the panel width open or closed, so content can never
       overflow. Only costs a narrower content max below ~1200px. */
    .with-panel {
      --_shell-panel-width: var(--_shell-panel-max);
    }

    /* The asides come from consumer snippets, so they are unscoped — the only two
       :global selectors the Shell needs. Both outrank layout.css's `> *` rule. */
    :is(.with-sidebar, .with-sidebar > :global(svelte-css-wrapper)) > :global(aside) {
      --sidebar-icon-width: var(--_shell-sidebar-icon);
      grid-column: sidebar-start / sidebar-end;
      grid-row: 1 / -1;
    }

    /* Second aside = the panel (general sibling, so the sidebar's optional overlay
       div in between doesn't matter); otherwise it lands on top of the rail. */
    .with-panel > :global(:is(aside, svelte-css-wrapper:has(> aside)) ~ aside),
    .with-panel
      > :global(:is(aside, svelte-css-wrapper:has(> aside)) ~ svelte-css-wrapper > aside) {
      grid-column: panel-start / panel-end;
      /* Unlike the rail, the panel starts below the header instead of overlapping
         (and swallowing clicks on) it. */
      grid-row: var(--_shell-panel-row, 1 / -1);
      /* Definite, not max-width: the aside clips its overflow, so its max-content
         contribution is ~0 and the fit-content track would collapse while open. */
      inline-size: var(--_shell-panel-max);
      max-inline-size: var(--_shell-panel-max);
      /* Sidebar defaults to 100svh, which overshoots by the header height here. */
      --sidebar-height: 100%;
    }

    .with-panel.with-header {
      --_shell-panel-row: 2 / -1;
    }
  }
</style>
