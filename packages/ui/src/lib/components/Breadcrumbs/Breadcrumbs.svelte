<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {}

  let { children, class: className, ...rest }: BreadcrumbsProps = $props();
</script>

<nav aria-label="Breadcrumb" {...rest} class={["breadcrumbs", className]}>
  <ol class="breadcrumbs-list">
    {@render children?.()}
  </ol>
</nav>

<style>
  @layer runative.components {
    nav {
      --_breadcrumbs-color: var(--breadcrumbs-color, var(--color-text-muted));
      --_breadcrumbs-hover-color: var(--breadcrumbs-hover-color, var(--color-text));
      --_breadcrumbs-current-color: var(--breadcrumbs-current-color, var(--color-text));
      --_breadcrumbs-font-weight: var(--breadcrumbs-font-weight, 400);
      --_breadcrumbs-font-size: var(--breadcrumbs-font-size, 1rem);
      --_breadcrumbs-separator: var(--breadcrumbs-separator, "/");
      --_breadcrumbs-separator-color: var(--breadcrumbs-separator-color, var(--_breadcrumbs-color));
      --_breadcrumbs-separator-size: var(--breadcrumbs-separator-size, 1em);
      --_breadcrumbs-gap: var(--breadcrumbs-gap, 0.375rem);
    }

    ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin: 0;
      padding: 0;
      font-size: var(--_breadcrumbs-font-size);
      font-weight: var(--_breadcrumbs-font-weight);
    }
  }
</style>
