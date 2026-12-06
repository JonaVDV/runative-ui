<script lang="ts">
  import type { HTMLInputAttributes, ClassValue } from "svelte/elements";

  interface Props extends Omit<HTMLInputAttributes, "type"> {
    checked?: boolean;
    class?: ClassValue;
  }

  let { checked = $bindable(false), class: className, ...rest }: Props = $props();
</script>

<div class={["switch", className]}>
  <input type="checkbox" role="switch" bind:checked {...rest} />
  <div class="switch-thumb" aria-hidden="true"></div>
</div>

<style>
  @layer runative.components {
    @property --_switch-thumb-position {
      syntax: "<length>";
      inherits: true;
      initial-value: 0px;
    }

    .switch {
      --_switch-width: var(--switch-width, 2.5em);
      --_switch-height: var(--switch-height, 1.25em);
      --_switch-border-radius: var(--switch-border-radius, 100vw);
      --_switch-border-color: var(
        --switch-border-color,
        color-mix(in oklch, var(--color-surface), var(--color-text) 26%)
      );
      --_switch-background-color: var(--switch-background-color, var(--color-border));
      --_switch-thumb-offset-sides: var(--switch-thumb-offset-sides, 0.125em);
      --_switch-thumb-color: var(--switch-thumb-color, var(--color-surface));
      --_switch-thumb-border-color: var(--switch-thumb-border-color, var(--color-surface-muted));
      --_switch-thumb-border-radius: var(--switch-thumb-border-radius, 50%);
      --_switch-thumb-size: calc(var(--_switch-height) - var(--_switch-thumb-offset-sides) * 2);

      /* Thumb rests at offset-sides when unchecked */
      --_switch-thumb-position: var(--_switch-thumb-offset-sides);

      anchor-scope: --switch;
      position: relative;
      width: fit-content;
      display: grid;
    }

    /* Move thumb to right side when checked */
    .switch:has(input:checked) {
      --_switch-thumb-position: calc(
        var(--_switch-width) - var(--_switch-thumb-size) - var(--_switch-thumb-offset-sides)
      );
    }

    input[type="checkbox"] {
      appearance: none;
      anchor-name: --switch;
      width: var(--_switch-width);
      height: var(--_switch-height);
      border: 1px solid var(--_switch-border-color);
      background-color: var(--_switch-background-color);
      border-radius: var(--_switch-border-radius);
      cursor: pointer;
      transition:
        background-color 0.3s ease-in-out,
        border-color 0.3s ease-in-out;

      &:checked {
        background-color: var(--switch-checked-background-color, var(--color-primary));
        border-color: var(
          --switch-checked-border-color,
          oklch(from var(--color-primary) calc(l - 0.08) c h)
        );
      }

      &:focus-visible {
        outline: 2px solid var(--switch-focus-color, var(--color-primary));
        outline-offset: 2px;
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }

      @media (prefers-reduced-motion: reduce) {
        transition-duration: 0.01ms;
      }
    }

    .switch-thumb {
      position: absolute;
      background-color: var(--_switch-thumb-color);
      border: 1px solid var(--_switch-thumb-border-color);
      position-anchor: --switch;
      inset-block: calc(var(--_switch-height) / 2 - var(--_switch-thumb-size) / 2);
      inset-inline-start: var(--_switch-thumb-position);
      width: var(--_switch-thumb-size);
      border-radius: var(--_switch-thumb-border-radius);
      aspect-ratio: 1 / 1;
      pointer-events: none;
      /* Animate the custom property — works because @property declares syntax: '<length>' */
      transition: --_switch-thumb-position 0.3s ease-in-out;

      @media (prefers-reduced-motion: reduce) {
        transition-duration: 0.01ms;
      }
    }
  }
</style>
