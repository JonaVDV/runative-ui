<script lang="ts">
  import favicon from "$lib/assets/favicon.svg";
  // app.css pulls in @runative/ui/styles itself, so the cascade order is
  // decided in CSS rather than by JS import order.
  import "../app.css";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<main class="layout">
  {@render children()}
</main>
