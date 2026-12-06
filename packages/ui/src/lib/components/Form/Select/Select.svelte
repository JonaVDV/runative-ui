<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";

  // `multiple` is omitted on purpose: the customisable select does not apply to
  // multi-select, so it would silently fall back to a native list box. Reach for
  // Combobox instead — see the component doc below.
  interface Props extends Omit<HTMLSelectAttributes, "multiple" | "size"> {
    options?: Array<{ value: string; label: string }>;
    children?: Snippet;
    ref?: HTMLSelectElement | null;
  }

  let { options, children, value = $bindable(), ref = $bindable(null), ...rest }: Props = $props();
</script>

<!--
@component Select

A single-choice select. In browsers that support `appearance: base-select` the
whole control — button, picker, options, checkmark — is styleable CSS; elsewhere
it degrades to a native select with a painted-on chevron. Theme it with the
`--select-*` custom properties.

> **Avoid `multiple`.** The customisable select does not apply to multi-select,
> so it falls back to the native list box: unstyled, inconsistent between
> browsers, and awkward to operate on touch. Reach for `Combobox` with
> `multiple` instead.
-->

<div class="select-wrapper">
  <select bind:value bind:this={ref} {...rest}>
    <button>
      <selectedcontent></selectedcontent>
    </button>
    {#each options ?? [] as { value, label }, i (i)}
      <option {value}>
        {label}
      </option>
    {:else}
      {@render children?.()}
    {/each}
  </select>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"></path></svg
  >
</div>

<style>
  @layer runative.components {
    .select-wrapper {
      position: relative;
      width: fit-content;
    }

    select {
      /* surface */
      --_select-background: var(--select-background, var(--color-surface));
      --_select-color: var(--select-color, var(--color-text));
      --_select-border-color: var(
        --select-border-color,
        var(--input-border-color, var(--color-border))
      );
      --_select-border-width: var(--select-border-width, var(--input-border-width, 1px));
      --_select-border-radius: var(--select-border-radius, 6px);

      /* padding — four sides, so the picker icon can claim its own strip on top
         of whatever inline-end padding the consumer asked for */
      --_select-padding-block-start: var(--select-padding-block-start, 0.5em);
      --_select-padding-block-end: var(--select-padding-block-end, 0.5em);
      --_select-padding-inline-start: var(--select-padding-inline-start, 0.75em);
      --_select-padding-inline-end: var(--select-padding-inline-end, 0.75em);

      /* picker icon */
      --_select-picker-icon-size: var(--select-picker-icon-size, 1rem);
      --_select-picker-icon-gap: var(--select-picker-icon-gap, 0.25em);
      --_select-picker-icon-color: var(--select-picker-icon-color, var(--color-text-muted));

      /* focus */
      --_select-focus-outline-width: var(
        --select-focus-outline-width,
        var(--input-focus-outline-width, 1px)
      );
      --_select-focus-outline-color: var(
        --select-focus-outline-color,
        var(--input-focus-outline-color, var(--color-primary))
      );

      background-color: var(--_select-background);
      color: var(--_select-color);
      border: var(--_select-border-width) solid var(--_select-border-color);
      border-radius: var(--_select-border-radius);
      padding-block: var(--_select-padding-block-start) var(--_select-padding-block-end);
      padding-inline: var(--_select-padding-inline-start)
        calc(
          var(--_select-padding-inline-end) + var(--_select-picker-icon-size) +
            var(--_select-picker-icon-gap)
        );
      field-sizing: content;

      &:hover {
        --_select-border-color: var(
          --select-border-hover-color,
          var(
            --input-border-hover-color,
            color-mix(in oklch, var(--color-border), var(--color-text) 25%)
          )
        );
        background-color: var(
          --select-background-hover,
          oklch(from var(--_select-background) calc(l - 0.02) c h)
        );
      }

      &:focus-visible {
        outline: var(--_select-focus-outline-width) solid var(--_select-focus-outline-color);
        --_select-border-color: transparent;
      }

      &:disabled {
        --_select-border-color: var(
          --select-border-disabled-color,
          var(--input-border-disabled-color, var(--color-surface-muted))
        );
        --_select-color: var(
          --select-color-disabled,
          var(
            --input-text-disabled-color,
            color-mix(in oklch, var(--color-surface), var(--color-text) 26%)
          )
        );
        --_select-background: var(
          --select-background-disabled,
          oklch(from var(--_select-background) calc(l - 0.03) c h)
        );
        cursor: not-allowed;
      }
    }

    /* ── Fallback: native select + a painted chevron ─────────────────────────── */
    @supports not (appearance: base-select) {
      select {
        appearance: none;
      }

      .select-wrapper svg {
        display: block;
        position: absolute;
        inset-block-start: 50%;
        /* The svg is a sibling of the select, so it cannot read the --_select-*
           privates declared on it — use the public vars with the same defaults. */
        inset-inline-end: var(--select-padding-inline-end, 0.75em);
        width: var(--select-picker-icon-size, 1rem);
        height: var(--select-picker-icon-size, 1rem);
        color: var(--select-picker-icon-color, var(--color-text-muted));
        translate: 0 -50%;
        pointer-events: none;
      }
    }

    /* ── Customisable select ─────────────────────────────────────────────────── */
    @supports (appearance: base-select) {
      /* The wrapper's chevron is only for the fallback; base-select gives the
         button its own ::picker-icon. */
      .select-wrapper svg {
        display: none;
      }

      select,
      select::picker(select) {
        appearance: base-select;
      }

      select {
        /* picker surface */
        --_select-picker-background: var(--select-picker-background, var(--color-surface));
        --_select-picker-color: var(--select-picker-color, var(--color-text));
        --_select-picker-border-color: var(
          --select-picker-border-color,
          var(--_select-border-color)
        );
        --_select-picker-border-radius: var(
          --select-picker-border-radius,
          var(--_select-border-radius)
        );
        --_select-picker-padding: var(--select-picker-padding, 0.25em);
        --_select-picker-gap: var(--select-picker-gap, 0.25em);
        --_select-picker-max-height: var(--select-picker-max-height, 18rem);
        /* The picker is anchored to the select, so anchor-size() can pin it to
           the button's width instead of letting it sprawl wider. */
        --_select-picker-min-width: var(--select-picker-min-width, anchor-size(width));
        --_select-picker-width: var(--select-picker-width, auto);
        --_select-picker-shadow: var(
          --select-picker-shadow,
          0 10px 30px oklch(from var(--color-text) l c h / 0.15)
        );

        /* options */
        --_select-option-padding: var(--select-option-padding, 0.375em 0.5em);
        --_select-option-border-radius: var(
          --select-option-border-radius,
          calc(var(--_select-border-radius) - 2px)
        );
        --_select-option-gap: var(--select-option-gap, 0.5em);
        --_select-option-hover-background: var(
          --select-option-hover-background,
          var(--color-surface-muted)
        );
        --_select-option-hover-color: var(--select-option-hover-color, inherit);
        --_select-option-checked-background: var(
          --select-option-checked-background,
          var(--color-surface-muted)
        );
        --_select-option-checked-color: var(--select-option-checked-color, inherit);
        --_select-option-disabled-opacity: var(--select-option-disabled-opacity, 0.5);
        --_select-checkmark-color: var(--select-checkmark-color, var(--color-primary));
        --_select-checkmark-size: var(--select-checkmark-size, 1em);
        --_select-checkmark-icon: var(
          --select-checkmark-icon,
          url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZWNrIj48cGF0aCBkPSJNMjAgNiA5IDE3bC01LTUiLz48L3N2Zz4=")
        );

        /* group labels */
        --_select-group-label-color: var(
          --select-group-label-color,
          color-mix(in oklch, currentColor 70%, transparent)
        );
        --_select-group-label-font-size: var(
          --select-group-label-font-size,
          var(--fs-300, 0.875em)
        );
        --_select-group-label-font-weight: var(
          --select-group-label-font-weight,
          var(--fw-medium, 500)
        );

        display: flex;
        align-items: center;
        gap: var(--_select-picker-icon-gap);
        /* base-select puts the icon inside the button, so the extra inline-end
           strip the fallback needed would double up here. */
        padding-inline-end: var(--_select-padding-inline-end);

        &::picker-icon {
          color: var(--_select-picker-icon-color);
          font-size: var(--_select-picker-icon-size);
          transition: rotate 150ms ease;
        }

        &:open::picker-icon {
          rotate: 180deg;
        }
      }

      select::picker(select) {
        background-color: var(--_select-picker-background);
        color: var(--_select-picker-color);
        border: var(--_select-border-width) solid var(--_select-picker-border-color);
        border-radius: var(--_select-picker-border-radius);
        padding: var(--_select-picker-padding);
        max-height: var(--_select-picker-max-height);
        min-width: var(--_select-picker-min-width);
        width: var(--_select-picker-width);
        overflow-y: auto;
        box-shadow: var(--_select-picker-shadow);

        /* animate the popover in/out — no-op where the properties are unsupported */
        opacity: 0;
        transition:
          opacity 150ms ease,
          display 150ms allow-discrete,
          overlay 150ms allow-discrete;
      }

      select:open::picker(select) {
        opacity: 1;
      }

      @starting-style {
        select:open::picker(select) {
          opacity: 0;
        }
      }

      /* :global — consumer-supplied <option>s arrive through the children snippet
         and carry the parent's style scope, not ours. */
      select :global(option) {
        display: flex;
        align-items: center;
        gap: var(--_select-option-gap);
        padding: var(--_select-option-padding);
        border-radius: var(--_select-option-border-radius);
        cursor: default;

        &:hover,
        &:focus {
          background-color: var(--_select-option-hover-background);
          color: var(--_select-option-hover-color);
        }

        &:checked {
          background-color: var(--_select-option-checked-background);
          color: var(--_select-option-checked-color);
        }

        &:disabled {
          opacity: var(--_select-option-disabled-opacity);
        }

        &::checkmark {
          order: 1;
          margin-inline-start: auto;
          color: var(--_select-checkmark-color);
          content: var(--_select-checkmark-icon);
          width: var(--_select-checkmark-size);
          height: var(--_select-checkmark-size);
        }
      }

      select :global(optgroup) {
        color: inherit;

        &::before {
          color: var(--_select-group-label-color);
          font-size: var(--_select-group-label-font-size);
          font-weight: var(--_select-group-label-font-weight);
          padding: var(--_select-option-padding);
        }
      }
    }
  }
</style>
