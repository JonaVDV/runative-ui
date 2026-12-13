<!-- Test-only fixture for Shell.svelte.test.ts (excluded from the package by the *.test.* files rule). -->
<script lang="ts">
  import Shell from "./Shell.svelte";
  import * as Sidebar from "$lib/components/Sidebar";

  interface Props {
    collapsible?: "icons-only" | "off-canvas" | "none";
    /** Pass a --css-prop to Sidebar.Root, which makes Svelte wrap it in <svelte-css-wrapper>. */
    cssProp?: boolean;
  }

  let { collapsible = "icons-only", cssProp = false }: Props = $props();
</script>

{#snippet items()}
  <Sidebar.Section label="Nav">
    <Sidebar.Item href="#one">One</Sidebar.Item>
    <Sidebar.Item href="#two">Two</Sidebar.Item>
  </Sidebar.Section>
{/snippet}

<Shell modules={["header", "content", "sidebar", "panel"]}>
  {#snippet header({ toggleSidebar })}
    <header class="full-width">
      <button type="button" onclick={toggleSidebar}>Toggle sidebar</button>
    </header>
  {/snippet}
  {#snippet sidebar()}
    {#if cssProp}
      <Sidebar.Root {collapsible} --sidebar-item-font-size="1rem">{@render items()}</Sidebar.Root>
    {:else}
      <Sidebar.Root {collapsible}>{@render items()}</Sidebar.Root>
    {/if}
  {/snippet}
  {#snippet panel()}
    {#if cssProp}
      <Sidebar.Root collapsible="none" --sidebar-item-font-size="1rem">Panel</Sidebar.Root>
    {:else}
      <Sidebar.Root collapsible="none">Panel</Sidebar.Root>
    {/if}
  {/snippet}
  <main><a href="#content">Content link</a></main>
</Shell>
