<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    label: string | Snippet;
    children?: Snippet;
  }

  let { label, children }: Props = $props();

  const labelId = $props.id();
</script>

<!-- menu > group > (ul role=none) > (li role=none) > menuitem -->
<div class="dropdown-group | full-width-subgrid" role="group" aria-labelledby={labelId}>
  {#if typeof label === "string"}
    <p class="dropdown-group-label" id={labelId}>{label}</p>
  {:else}
    <p class="dropdown-group-label" id={labelId}>{@render label?.()}</p>
  {/if}
  <ul class="full-width-subgrid" role="none">
    {@render children?.()}
  </ul>
</div>
