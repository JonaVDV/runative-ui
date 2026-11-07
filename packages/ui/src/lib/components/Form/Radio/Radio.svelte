<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";

  interface Props extends HTMLInputAttributes {
    group?: unknown;
  }

  let { group = $bindable(), ...rest }: Props = $props();
</script>

<!--
@component Radio

A single radio input. Same CSS custom property strategy as `Input`/`Textarea`:
every property falls back to `--radio-*`, then to `--input-*`, then to a default.
The dot is drawn with `::after`, so no extra markup and it works without JS.
-->

<input type="radio" bind:group {...rest} />

<style>
  @layer runative.components {
    input {
      --_radio-size: var(--radio-size, 1.25rem);
      --_radio-border-width: var(--radio-border-width, var(--input-border-width, 1px));
      --_radio-border-radius: var(--radio-border-radius, 50%);
      --_radio-border-color: var(
        --radio-border-color,
        var(--input-border-color, var(--color-border))
      );
      --_radio-background: var(--radio-background, var(--input-background, var(--color-surface)));
      --_radio-dot-color: var(--radio-dot-color, var(--color-primary));
      --_radio-dot-scale: var(--radio-dot-scale, 0.5);
      --_radio-transition: var(--radio-transition, 0.12s ease);

      --_radio-focus-outline-width: var(
        --radio-focus-outline-width,
        var(--input-focus-outline-width, 1px)
      );
      --_radio-focus-outline-color: var(
        --radio-focus-outline-color,
        var(--input-focus-outline-color, var(--color-primary))
      );

      appearance: none;
      margin: 0;
      display: grid;
      place-items: center;
      inline-size: var(--_radio-size);
      aspect-ratio: 1;
      border: var(--_radio-border-width) solid var(--_radio-border-color);
      border-radius: var(--_radio-border-radius);
      background-color: var(--_radio-background);
      cursor: pointer;

      &::after {
        content: "";
        inline-size: 100%;
        aspect-ratio: 1;
        border-radius: inherit;

        background-color: var(--_radio-dot-color);
        scale: 0;
        transition: scale var(--_radio-transition);
      }

      &:hover {
        --_radio-border-color: var(
          --radio-border-hover-color,
          var(
            --input-border-hover-color,
            color-mix(in oklch, var(--color-border), var(--color-text) 25%)
          )
        );
      }

      &:checked {
        --_radio-border-color: var(--radio-border-checked-color, var(--_radio-dot-color));
        &::after {
          scale: var(--_radio-dot-scale);
        }
      }

      &:focus-visible {
        outline: var(--_radio-focus-outline-width) solid var(--_radio-focus-outline-color);
        outline-offset: var(--radio-focus-outline-offset, 2px);
      }

      &:disabled {
        --_radio-background: var(
          --radio-background-disabled,
          var(--input-background-disabled, oklch(from var(--_radio-background) calc(l - 0.03) c h))
        );
        cursor: not-allowed;
        opacity: 0.6;
      }

      &[aria-invalid="true"] {
        --_radio-border-color: var(
          --radio-border-invalid-color,
          var(--input-border-invalid-color, var(--color-danger))
        );
        --_radio-focus-outline-color: var(--_radio-border-color);
      }
    }
  }
</style>
