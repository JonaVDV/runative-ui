<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  import { type ConditionalProps } from "$lib/types";

  interface BaseProps extends HTMLInputAttributes {
    ref?: HTMLElement | null;
  }

  type Props = ConditionalProps<
    BaseProps,
    "type",
    "number",
    {
      hasSpinner?: boolean;
    },
    {
      hasSpinner?: never;
    }
  >;

  let {
    type = "text",
    hasSpinner = type === "number",
    value = $bindable(""),
    ref = $bindable(null),
    ...rest
  }: Props = $props();
</script>

<!-- 
@component Input

A text input field for forms. This component encapsulates the styling and behavior of all text based inputs, like password, email, text, etc. It should be used in conjunction with the `Field` component to ensure proper form handling and validation.

-->

<input bind:value bind:this={ref} class:has-spinner={hasSpinner} {type} {...rest} />

<style>
  @layer runative.components {
    input {
      /* border */
      --_input-border-color: var(--input-border-color, var(--color-border));
      --_input-border-radius: var(--input-border-radius, 4px);
      --_input-border-width: var(--input-border-width, 1px);

      /* focus */
      --_input-focus-outline-width: var(--input-focus-outline-width, 1px);
      --_input-focus-outline-color: var(--input-focus-outline-color, var(--color-outline));

      /* padding */
      --_input-padding-block: var(--input-padding-block, 0.5em);
      --_input-padding-inline: var(--input-padding-inline, 0.75em);
      --_input-padding: var(
        --input-padding,
        var(--_input-padding-block) var(--_input-padding-inline)
      );

      /* text */
      --_input-text-color: var(--input-text-color, var(--color-text));
      --_input-placeholder-color: var(--input-placeholder-color, var(--color-text-muted));

      /* miscellaneous */
      --_input-width: var(--input-width, auto);
      --_input-background: var(--input-background, var(--color-surface));

      border: var(--_input-border-width) solid var(--_input-border-color);
      border-radius: var(--_input-border-radius);
      padding: var(--_input-padding);
      color: var(--_input-text-color);
      width: var(--_input-width);
      background-color: var(--_input-background);

      &::placeholder {
        color: var(--_input-placeholder-color);
      }

      &:hover {
        --_input-border-color: var(
          --input-border-hover-color,
          color-mix(in oklch, var(--color-border), var(--color-text) 25%)
        );
        background-color: var(
          --input-background-hover,
          oklch(from var(--_input-background) calc(l - 0.02) c h)
        );
      }

      &:focus-visible {
        outline: var(--_input-focus-outline-width) solid var(--_input-focus-outline-color);
        --_input-border-color: transparent;
      }

      &:disabled {
        --_input-border-color: var(--input-border-disabled-color, var(--color-border));
        --_input-text-color: var(--input-text-disabled-color, var(--color-text-muted));
        --_input-background: var(
          --input-background-disabled,
          oklch(from var(--_input-background) calc(l - 0.03) c h)
        );
        cursor: not-allowed;
      }

      /* define user-valid first to make sure the invalid state takes precedence */
      &:user-valid {
        --_input-border-color: var(--input-border-valid-color, var(--color-success));
      }

      &[aria-invalid="true"] {
        --_input-border-invalid-color: var(--input-border-invalid-color, var(--color-danger));
        --_input-border-color: var(--_input-border-invalid-color);
        --_input-focus-outline-color: var(
          --input-focus-outline-invalid-color,
          var(--_input-border-invalid-color)
        );
      }
    }

    /* firefox */
    input[type="number"].has-spinner {
      appearance: textfield;
    }

    /* safari / chromium */
    input[type="number"].has-spinner::-webkit-outer-spin-button,
    input[type="number"].has-spinner::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }
</style>
