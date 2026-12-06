<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { AlertVariant } from "../../types";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet;
    actions?: Snippet;
    ref?: HTMLElement | null;
    variant?: AlertVariant;
  }

  let {
    children,
    actions,
    role: roleProp,
    variant = "default",
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  // danger/warning interrupt (assertive); other variants announce politely.
  const role = $derived(
    roleProp ?? (variant === "danger" || variant === "warning" ? "alert" : "status"),
  );
  const ariaLive: Props["aria-live"] = $derived(role === "alert" ? "assertive" : "polite");
</script>

<div
  {role}
  aria-live={ariaLive}
  aria-atomic="true"
  {...rest}
  class={["alert", rest.class]}
  data-variant={variant}
  bind:this={ref}
>
  {@render children?.()}

  {#if actions}
    <div class="alert-actions">
      {@render actions()}
    </div>
  {/if}
</div>

<style>
  @layer runative.components {
    .alert {
      --_alert-background: var(--alert-background, var(--color-surface-raised));
      --_alert-border-radius: var(--alert-border-radius, 0.25rem);
      --_alert-padding: var(--alert-padding, 1em);
      --_alert-gap: var(--alert-gap, 0.75em);

      background: var(--_alert-background);
      color: var(--_alert-color, currentColor);
      border: var(--alert-border-width, 1px) var(--alert-border-style, solid)
        var(--_alert-border-color, currentColor);
      border-radius: var(--_alert-border-radius);
      padding: var(--_alert-padding);
      display: inline-grid;
      grid-auto-flow: column;
      align-items: start;
      width: fit-content;
      gap: var(--_alert-gap);
      max-inline-size: var(--alert-max-width, none);
    }

    .alert[data-variant] {
      --_alert-color-l: var(--alert-color-l, 5%);
      --_alert-color-c: var(--alert-color-c, 0);
      --_alert-color-h: var(--alert-color-h, 0);
      --_alert-border-l: var(--alert-border-l, 80%);
      --_alert-border-c: var(--alert-border-c, 0);
      --_alert-border-h: var(--alert-border-h, 0);
      --_alert-color: var(
        --alert-color,
        oklch(
          from var(--_alert-background) var(--_alert-color-l) calc(c + var(--_alert-color-c))
            calc(h + var(--_alert-color-h)) / 1
        )
      );
      --_alert-border-color: var(
        --alert-border-color,
        oklch(
          from var(--_alert-background) var(--_alert-border-l) calc(c + var(--_alert-border-c))
            calc(h + var(--_alert-border-h)) / 1
        )
      );
    }

    .alert-actions {
      display: flex;
      gap: var(--alert-actions-gap, 0.5em);
      align-items: center;
    }

    /* ── Variants ─────────────────────────────────────────────────────── */

    .alert[data-variant="default"] {
      --alert-background: var(--color-surface-raised);
    }
    .alert[data-variant="success"] {
      --alert-background: oklch(from var(--color-success) 95% 0.051 h);
    }
    .alert[data-variant="warning"] {
      --alert-background: oklch(from var(--color-warning) 95% 0.051 h);
    }
    .alert[data-variant="danger"] {
      --alert-background: oklch(from var(--color-danger) 95% 0.051 h);
    }
    .alert[data-variant="info"] {
      --alert-background: oklch(from var(--color-info) 95% 0.051 h);
    }
  }
</style>
