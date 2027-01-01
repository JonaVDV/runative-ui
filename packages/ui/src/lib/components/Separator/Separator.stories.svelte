<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import Separator from "./Separator.svelte";

  const { Story } = defineMeta({
    title: "Components/Separator",
    component: Separator,
    argTypes: {
      orientation: {
        description: "The orientation of the separator. Can be either horizontal or vertical.",
      },
    },
    tags: ["autodocs"],
  });
</script>

<Story name="Default">
  {#snippet template(args)}
    <div>
      <Separator {...args} />
    </div>
  {/snippet}
</Story>
<Story name="Vertical" args={{ orientation: "vertical" }}>
  {#snippet template(args)}
    <div class="seperator-vertical">
      <Separator {...args} />
    </div>
  {/snippet}
</Story>

<style>
  div {
    display: grid;
    height: 100svh;
    align-items: center;
    justify-content: stretch;
  }

  div.seperator-vertical {
    justify-content: center;
    align-items: stretch;
  }
</style>
