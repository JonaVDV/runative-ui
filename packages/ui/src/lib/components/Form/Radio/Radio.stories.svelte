<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import Radio from "./Radio.svelte";
  import "./RadioGroup.variants.css";

  const { Story } = defineMeta({
    component: Radio,
    parameters: {
      layout: "centered",
    },
    tags: ["autodocs"],
    title: "Components/Form/Radio",
  });
</script>

<script>
  let picked = $state("b");
  let states = $state("b");
  let themed = $state("a");
  let inherit = $state("a");
</script>

<!-- Bare item. Radios only make sense in a group, see the next story. -->
<Story name="Default">
  <Radio name="default" value="a" />
</Story>

<!-- bind:group across items sharing a name — the selected value is a plain string. -->
<Story name="Group">
  {#snippet template()}
    <fieldset>
      <legend>Picked: {picked}</legend>
      {#each ["a", "b", "c"] as value (value)}
        <label>
          <Radio name="group" {value} bind:group={picked} />
          Option {value.toUpperCase()}
        </label>
      {/each}
    </fieldset>
  {/snippet}
</Story>

<!-- Disabled, checked-and-disabled, invalid. -->
<Story name="States">
  {#snippet template()}
    <fieldset>
      <label><Radio name="states" value="a" disabled /> Disabled</label>
      <label
        ><Radio name="states" value="b" bind:group={states} disabled />
        Checked + disabled</label
      >
      <label><Radio name="invalid" value="c" aria-invalid="true" /> Invalid</label>
    </fieldset>
  {/snippet}
</Story>

<!-- Everything is a custom property: size, dot, radius, transition. -->
<Story name="Themed">
  {#snippet template()}
    <fieldset class="themed">
      <label><Radio name="themed" value="a" bind:group={themed} /> Big square, slow dot</label>
      <label><Radio name="themed" value="b" bind:group={themed} /> Second</label>
    </fieldset>
  {/snippet}
</Story>

<!-- No --radio-* set: values fall through to the shared --input-* vars. -->
<Story name="Inherits --input-*">
  {#snippet template()}
    <fieldset class="input-themed">
      <label
        ><Radio name="inherit" value="a" bind:group={inherit} /> Uses --input-border-color</label
      >
      <label><Radio name="inherit" value="b" bind:group={inherit} /> Second</label>
    </fieldset>
  {/snippet}
</Story>

<style>
  fieldset {
    display: grid;
    gap: 0.5rem;
    border: 0;
    padding: 0;
  }
  label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .themed {
    --radio-size: 2rem;
    --radio-border-radius: 0.375rem;
    --radio-dot-scale: 0.6;
    --radio-dot-color: oklch(0.65 0.2 25);
    --radio-transition: 0.4s ease;
  }
  .input-themed {
    --input-border-color: oklch(0.6 0.15 165);
    --input-border-width: 2px;
  }
</style>
