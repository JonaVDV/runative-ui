<script lang="ts" module>
  import { Button } from "../Button";
  import HoverCard from "./HoverCard.svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";

  const { Story } = defineMeta({
    title: "Components/HoverCard",
    component: HoverCard,
  });
</script>

<Story name="Default">
  {#snippet template()}
    <HoverCard>
      {#snippet trigger({ props })}
        <Button {...props}>Hover me</Button>
      {/snippet}

      test
    </HoverCard>
  {/snippet}
</Story>
