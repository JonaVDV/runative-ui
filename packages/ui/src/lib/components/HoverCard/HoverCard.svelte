<script lang="ts">
  import type { ComponentProps } from "svelte";
  import Popover from "../Popover/Popover.svelte";
  import { createAttachmentKey } from "svelte/attachments";
  import { interestFor, interestTarget } from "$lib/utils/interest.svelte.js";

  interface HoverCardProps extends ComponentProps<typeof Popover> {
    delayEnd?: number;
    delayStart?: number;
  }

  let {
    trigger: triggerProp,
    children,
    delayEnd = 300,
    delayStart = 300,
    position,
    ref = $bindable(null),
    ...rest
  }: HoverCardProps = $props();

  let id = $props.id();
</script>

<Popover bind:ref popover="manual" {position} {...rest} {@attach interestTarget(id)}>
  {#snippet trigger({ props })}
    {@render triggerProp({
      props: {
        ...props,

        [createAttachmentKey()]: interestFor({
          id: id,
          group: "hovercard",
          delayEnd,
          delayStart,
        }),
      },
    })}
  {/snippet}

  {@render children?.()}
</Popover>
