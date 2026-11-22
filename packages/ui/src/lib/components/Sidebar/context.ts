import { createContext } from "svelte";

export interface SidebarState {
  /** Desktop rail state (icons-only / off-canvas). */
  collapsed: boolean;
  /** Mobile drawer state; separate so the drawer always starts closed. */
  open: boolean;
  /** The collapsible aside, so `toggle` can tell which mode it is in. */
  aside: HTMLElement | null;
  /** Flips `open` in drawer mode, `collapsed` otherwise. */
  toggle: () => void;
  setCollapsed: (collapsed: boolean) => void;
}

export const [getSidebarState, setSidebarState] = createContext<SidebarState>();

/** Drawer mode = Sidebar's CSS gate reads 0px (below --sidebar-mobile-breakpoint). */
export function isDrawer(aside: HTMLElement | null) {
  const parent = aside?.parentElement;
  return !!parent && getComputedStyle(parent).getPropertyValue("--_sidebar-gate") === "0px";
}
