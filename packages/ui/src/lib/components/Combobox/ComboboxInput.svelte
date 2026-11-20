<script lang="ts">
  import * as InputGroup from "$lib/components/Form/InputGroup";
  import Button from "$lib/components/Button/Button.svelte";
  import { Input } from "$lib/components/Form/Input";
  import Badge from "$lib/components/Badge/Badge.svelte";
  import { ComboboxState, type Item } from "./combobox.svelte.js";
  import type { Snippet } from "svelte";

  interface Props {
    /** Set when a visible <label> elsewhere already renders the name. */
    labelledby?: string;
    placeholder?: string;
    /** Custom chip content for a selected value; defaults to its label. */
    chip?: Snippet<[Item]>;
    showTrigger?: boolean;
    disabled?: boolean;
    popovertarget?: string;
    "data-popover-trigger"?: boolean;
    [key: string]: unknown;
  }

  // Popover's trigger props drive the toggle; everything else (id, disabled,
  // required, …) belongs on the <input>. `type`/`style` are the trigger's
  // button type and anchor-name, neither of which the input wants.
  let {
    labelledby,
    placeholder,
    chip,
    showTrigger = true,
    disabled,
    popovertarget,
    "data-popover-trigger": popoverTrigger,
    type: _type,
    style: _style,
    ...rest
  }: Props = $props();

  const combobox = ComboboxState.get();
  const listboxId = $derived(combobox.listbox?.id);
</script>

<div class="combobox-input" data-multiple={combobox.multiple}>
  <InputGroup.Root class="combobox-input-group">
    <div class="chips">
      {#if combobox.multiple}
        {#each combobox.values as value (value)}
          <Badge>
            {#if chip}{@render chip(value)}{:else}{combobox.labelFor(value)}{/if}
            <button
              type="button"
              class="chip-remove"
              tabindex="-1"
              aria-label="Remove {combobox.labelFor(value)}"
              onclick={() => combobox.deselect(value)}
            >
              <svg
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
              </svg>
            </button>
          </Badge>
        {/each}
      {/if}
      <Input
        {...rest}
        {disabled}
        type="text"
        size={1}
        role="combobox"
        aria-label={labelledby ? undefined : combobox.label}
        aria-labelledby={labelledby}
        {placeholder}
        autocomplete="off"
        autocorrect="off"
        spellcheck={false}
        aria-expanded={combobox.isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={(combobox.isOpen && combobox.highlighted) || undefined}
        bind:ref={combobox.input}
        bind:value={combobox.query}
        oninput={() => combobox.open()}
        onclick={() => combobox.open()}
        onkeydown={(e) => combobox.onkeydown(e)}
      />
    </div>
    {#if !combobox.multiple && showTrigger}
      <InputGroup.Addon align="inline-end">
        <Button
          {popovertarget}
          data-popover-trigger={popoverTrigger}
          {disabled}
          variant="stripped"
          type="button"
          tabindex={-1}
          aria-label="Toggle options"
        >
          <svg
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m7 15 5 5 5-5"></path><path d="m7 9 5-5 5 5"></path>
          </svg>
        </Button>
      </InputGroup.Addon>
    {/if}
  </InputGroup.Root>
</div>

<style>
  @layer runative.components {
    .combobox-input :global(.combobox-input-group) {
      anchor-name: --combobox-input;
    }

    .combobox-input {
      --_combobox-chip-gap: var(--combobox-chip-gap, 0.25em);
      --_combobox-chips-padding: var(--combobox-chips-padding, 0.25em);
      --_combobox-input-min-width: var(--combobox-input-min-width, 10ch);

      /* the group hands its padding to the input; we want it on .chips instead */
      --input-group-padding: var(--combobox-input-padding, 0.25em 0.5em);
      max-width: var(--combobox-max-width, 20rem);
      flex: 1;
    }

    /* the chip row fills the group and wraps; the input is the flexible tail */
    .chips {
      /* inherited by the badges */
      --badge-background: var(--combobox-chip-background, var(--color-surface-muted));
      --badge-color: var(--combobox-chip-color, var(--color-text));
      --badge-border-radius: var(--combobox-chip-border-radius, 4px);
      --badge-padding: var(--combobox-chip-padding, 0.15em 0.4em);
      --badge-font-size: var(--combobox-chip-font-size, var(--fs-300, 0.875em));

      --input-background: transparent;
      --input-background-hover: transparent;

      display: flex;
      flex: 1;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--_combobox-chip-gap);
      min-width: 0;
      padding: var(--_combobox-chips-padding);
    }

    .chips :global(input) {
      /* min-width:auto + the ~20ch intrinsic size is what stops a bare input from
  		   shrinking at all; size={1} handles that everywhere, field-sizing is the
  		   progressive enhancement (~83%: no Firefox, recent Safari only) that also
  		   lets it grow past the flex basis as you type */
      field-sizing: content;
      flex: 1 1 var(--_combobox-input-min-width);
      min-width: var(--_combobox-input-min-width);
    }

    .chip-remove {
      display: grid;
      place-items: center;
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;
      opacity: var(--combobox-chip-remove-opacity, 0.6);

      &:hover {
        opacity: var(--combobox-chip-remove-hover-opacity, 1);
      }
    }
  }
</style>
