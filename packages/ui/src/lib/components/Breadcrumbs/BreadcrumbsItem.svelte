<script lang="ts">
  import type { HTMLLiAttributes } from "svelte/elements";

  interface Props extends HTMLLiAttributes {
    /** Marks the current page (`aria-current="page"`). */
    current?: boolean;
    href?: string | undefined | null;
  }

  let { children, current = false, href, class: className, ...rest }: Props = $props();
</script>

<li {...rest} class={["breadcrumbs-item", className]}>
  {#if href}
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
    <a {href} aria-current={current ? "page" : undefined}>{@render children?.()}</a>
  {:else if current}
    <span aria-current="page">{@render children?.()}</span>
  {:else}
    {@render children?.()}
  {/if}
</li>

<style>
  @layer runative.components {
    li {
      list-style: none;
      display: inline-flex;
      align-items: center;
    }

    li:not(:last-child)::after {
      content: var(--_breadcrumbs-separator) / "";
      color: var(--_breadcrumbs-separator-color);
      font-size: var(--_breadcrumbs-separator-size);
      margin-inline: var(--_breadcrumbs-gap);
      display: flex;
      /* aspect-ratio: 1/1; */
    }

    a,
    span {
      color: var(--_breadcrumbs-color);
      text-decoration: none;
    }

    a:hover {
      color: var(--_breadcrumbs-hover-color);
    }

    [aria-current="page"] {
      color: var(--_breadcrumbs-current-color);
    }
  }
</style>
