<script lang="ts">
  import type { Snippet } from "svelte";
  import { CommandState } from "./command.svelte";

  const commandState = CommandState.get();

  let { children }: { children?: Snippet } = $props();
</script>

<ul role="listbox" class="command-list" bind:this={commandState.listNode}>
  {@render children?.()}
</ul>

<style>
  @layer runative.components {
    .command-list {
      --_command-list-max-height: var(--command-list-max-height, 22rem);
      --_command-list-padding: var(--command-list-padding, 0.25em);

      display: grid;
      list-style: none;
      margin: 0;
      padding: var(--_command-list-padding);
      max-block-size: var(--_command-list-max-height);
      overflow-y: auto;
      overscroll-behavior: contain;
    }
  }
</style>
