<script lang="ts">
  import type { Snippet } from "svelte";
  import { isDrawer, setSidebarState, type SidebarState } from "./context";

  interface Props {
    children?: Snippet;
    /**
     * Bindable collapsed state. When the parent binds this prop
     * (`bind:collapsed`) they become the single source of truth — useful
     * for persisting the value to localStorage or a server preference.
     * Without a binding it is managed internally and defaults to `false`.
     */
    collapsed?: boolean;
    /**
     * Called whenever the collapsed state changes. Receives the new value so
     * you can persist it without needing a full two-way binding.
     */
    oncollapsechange?: (collapsed: boolean) => void;
  }

  let { children, collapsed = $bindable(false), oncollapsechange }: Props = $props();

  let open = $state(false);

  const sidebarState: SidebarState = {
    get collapsed() {
      return collapsed;
    },
    set collapsed(value: boolean) {
      collapsed = value;
      oncollapsechange?.(value);
    },
    get open() {
      return open;
    },
    set open(value: boolean) {
      open = value;
    },
    aside: null,
    toggle() {
      if (isDrawer(this.aside)) this.open = !this.open;
      else this.collapsed = !this.collapsed;
    },
    setCollapsed(value: boolean) {
      this.collapsed = value;
    },
  };

  setSidebarState(sidebarState);

  /** For owners of the provider (the Shell) that can't read its context. */
  export function toggle() {
    sidebarState.toggle();
  }
</script>

{@render children?.()}
