<script lang="ts">
  import Popover from "$lib/components/Popover/Popover.svelte";
  import { interestFor, interestTarget } from "$lib/utils/interest.svelte.js";
  import type { ComponentProps, Snippet } from "svelte";
  import { createAttachmentKey } from "svelte/attachments";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends ComponentProps<typeof Popover> {
    content: string | Snippet;
    openOnHover?: boolean;
    openDelay?: number;
    closeDelay?: number;
    skipDelayDuration?: number;
    position?: string;
  }

  let {
    children: childrenProp,
    trigger: triggerProp,
    content,
    openOnHover = true,
    openDelay = 500,
    closeDelay = 150,
    skipDelayDuration = 300,
    position,
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

<Popover bind:ref role="tooltip" {@attach interestTarget(id)} popover="hint" {position} {...rest}>
  {#snippet trigger({ props })}
    {@render triggerProp({
      props: {
        ...props,
        // popovertarget is the tooltip element's id
        "aria-describedby": props.popovertarget,
        [createAttachmentKey()]: interestFor({
          id: id,
          group: "tooltip",
        }),
      },
    })}
  {/snippet}
  {#if typeof content === "string"}
    {content}
  {:else}
    {@render content()}
  {/if}
</Popover>
