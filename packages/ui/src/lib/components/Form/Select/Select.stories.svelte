<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import Select from "./Select.svelte";

  const options = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  const { Story } = defineMeta({
    title: "Components/Form/Select",
    component: Select,
    tags: ["autodocs"],
    argTypes: {
      disabled: { control: "boolean" },
      multiple: { control: "boolean" },
    },
    args: { options },
  });
</script>

<script>
  // oxlint-disable-next-line import/no-unassigned-import
  import "./Select.variants.css";
</script>

<!-- ── Basics ─────────────────────────────────────────────────────────────── -->

<Story name="Default" />

<Story name="Disabled" args={{ disabled: true }} />

<!-- Options supplied as markup instead of the `options` prop. Anything the
     children snippet renders is styled the same. -->
<Story name="Children as options">
  {#snippet template()}
    <Select>
      <option value="a">Written as markup</option>
      <option value="b">Second choice</option>
      <option value="c" disabled>Unavailable</option>
    </Select>
  {/snippet}
</Story>

<Story name="Groups">
  {#snippet template()}
    <Select>
      <optgroup label="Fruit">
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
        <option value="fig">Fig</option>
      </optgroup>
      <optgroup label="Vegetables">
        <option value="leek">Leek</option>
        <option value="fennel">Fennel</option>
      </optgroup>
    </Select>
  {/snippet}
</Story>

<!-- Past --select-picker-max-height the picker scrolls instead of growing. -->
<Story name="Long list (scrolls)">
  {#snippet template()}
    <Select
      options={Array.from({ length: 40 }, (_, i) => ({
        value: `c${i}`,
        label: `Country number ${i + 1}`,
      }))}
    />
  {/snippet}
</Story>

<!-- ── Sizing ─────────────────────────────────────────────────────────────── -->

<!-- The button is `field-sizing: content`, so it shrinks to the selected label
     while the picker stays at least as wide via anchor-size(). Set
     --select-picker-width to pin the two together exactly. -->
<Story name="Sizing / Picker matches the button">
  {#snippet template()}
    <div style="display: flex; gap: 2rem; align-items: start;">
      <Select
        options={[
          { value: "s", label: "S" },
          { value: "m", label: "A much longer option label" },
        ]}
      />
      <Select
        style="--select-picker-width: anchor-size(width);"
        options={[
          { value: "s", label: "S" },
          { value: "m", label: "A much longer option label" },
        ]}
      />
    </div>
  {/snippet}
</Story>

<Story name="Sizing / Padding on four sides">
  {#snippet template()}
    <Select
      style="--select-padding-block-start: 0.75rem; --select-padding-block-end: 0.75rem; --select-padding-inline-start: 1.25rem; --select-padding-inline-end: 1rem; --select-picker-icon-gap: 0.75rem;"
      {options}
    />
  {/snippet}
</Story>

<!-- ── Customization layers ──────────────────────────────────────────────── -->

<!-- Layer 1: recolor the closed control. The picker follows by default — its
     background/color/border fall back to the button's. -->
<Story name="Customization / Layer 1: brand surface">
  {#snippet template()}
    <Select
      style="--select-background: var(--color-primary); --select-color: var(--color-surface); --select-border-color: transparent; --select-picker-icon-color: currentColor;"
      {options}
    />
  {/snippet}
</Story>

<!-- Layer 2: diverge — dark picker under a light button. -->
<Story name="Customization / Layer 2: picker on its own">
  {#snippet template()}
    <Select
      style="--select-picker-background: var(--color-text); --select-picker-color: var(--color-surface); --select-picker-border-color: oklch(from var(--color-text) calc(l + 0.1) c h); --select-option-hover-background: oklch(from var(--color-text) calc(l + 0.1) c h); --select-option-checked-background: oklch(from var(--color-text) calc(l + 0.16) c h); --select-checkmark-color: var(--color-primary);"
      {options}
    />
  {/snippet}
</Story>

<!-- Layer 3: per-state option colors, no derivation. -->
<Story name="Customization / Layer 3: option states">
  {#snippet template()}
    <Select
      style="--select-option-hover-background: oklch(0.7 0.2 30); --select-option-hover-color: #fff; --select-option-checked-background: color-mix(in oklch, oklch(0.7 0.2 30) 18%, transparent); --select-checkmark-color: oklch(0.55 0.2 30);"
      {options}
    />
  {/snippet}
</Story>

<!-- Shape: pill button, roomy picker, big radius on the rows. -->
<Story name="Customization / Pill">
  {#snippet template()}
    <Select
      style="--select-border-radius: 999px; --select-padding-inline-start: 1rem; --select-padding-inline-end: 1rem; --select-picker-border-radius: 16px; --select-picker-padding: 0.5rem; --select-option-border-radius: 999px; --select-option-padding: 0.5rem 0.875rem;"
      {options}
    />
  {/snippet}
</Story>

<!-- The checkmark is content + color + size, so any icon works: a glyph, or a
     data: URI as in the variants file's default. -->
<Story name="Customization / Checkmark icon">
  {#snippet template()}
    <div style="display: flex; gap: 2rem;">
      <Select style="--select-checkmark-icon: '→'; --select-checkmark-size: auto;" {options} />
      <Select
        style="--select-checkmark-icon: '●'; --select-checkmark-size: auto; --select-checkmark-color: var(--color-primary);"
        {options}
      />
      <Select style="--select-checkmark-icon: none;" {options} />
    </div>
  {/snippet}
</Story>

<Story name="Customization / Group labels">
  {#snippet template()}
    <Select
      style="--select-group-label-color: var(--color-primary); --select-group-label-font-weight: 700; --select-group-label-font-size: 0.75rem;"
    >
      <optgroup label="FRUIT">
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
      </optgroup>
      <optgroup label="VEGETABLES">
        <option value="leek">Leek</option>
      </optgroup>
    </Select>
  {/snippet}
</Story>

<!-- ── Not recommended ────────────────────────────────────────────────────── -->

<!-- `multiple` opts out of the customisable select entirely: the browser falls
     back to a native list box, so none of the picker/option theming lands and
     the control behaves differently in every browser. Use Combobox with
     `multiple` instead. Kept here only so the fallback is visible. -->
<Story name="Not recommended / Multiple" args={{ multiple: true }} />
