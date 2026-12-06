<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, within } from "storybook/test";
  import { Toggle } from "$lib/components/Toggle";
  import ToggleGroup from "./ToggleGroup.svelte";
  import Bold from "~icons/lucide/bold";
  import Italic from "~icons/lucide/italic";
  import Underline from "~icons/lucide/underline";

  const { Story } = defineMeta({
    title: "Components/Toggle Group",
    component: ToggleGroup,
    parameters: { layout: "centered" },
    tags: ["autodocs"],
  });
</script>

<Story
  name="Multiple"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bold = canvas.getByRole("button", { name: "Bold" });
    const italic = canvas.getByRole("button", { name: "Italic" });
    await userEvent.click(bold);
    await userEvent.click(italic);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "false");
  }}
>
  {#snippet template()}
    <ToggleGroup aria-label="Text formatting">
      <Toggle value="bold" aria-label="Bold"><Bold aria-hidden="true" /></Toggle>
      <Toggle value="italic" aria-label="Italic"><Italic aria-hidden="true" /></Toggle>
      <Toggle value="underline" aria-label="Underline"><Underline aria-hidden="true" /></Toggle>
    </ToggleGroup>
  {/snippet}
</Story>

<Story
  name="Single"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const left = canvas.getByRole("button", { name: "Left" });
    const right = canvas.getByRole("button", { name: "Right" });
    await userEvent.click(right);
    await expect(right).toHaveAttribute("aria-pressed", "true");
    await expect(left).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(right);
    await expect(right).toHaveAttribute("aria-pressed", "false");
  }}
>
  {#snippet template()}
    <ToggleGroup multiple={false} value="left" aria-label="Alignment">
      <Toggle value="left">Left</Toggle>
      <Toggle value="center">Center</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  {/snippet}
</Story>

<Story name="Vertical">
  {#snippet template()}
    <ToggleGroup orientation="vertical" aria-label="Text formatting">
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  {/snippet}
</Story>

<Story name="Segmented">
  {#snippet template()}
    <ToggleGroup
      --toggle-group-variant="segmented"
      multiple={false}
      value="week"
      aria-label="Range"
    >
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
      <Toggle value="month">Month</Toggle>
    </ToggleGroup>
  {/snippet}
</Story>
