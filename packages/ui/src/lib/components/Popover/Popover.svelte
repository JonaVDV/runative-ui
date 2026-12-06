<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    trigger: Snippet<
      [
        {
          props: {
            popovertarget: string;
            style: string;
            ["data-popover-trigger"]: true;
            type: "button";
            onpointerenter?: HTMLAttributes<HTMLElement>["onpointerenter"];
            onpointerleave?: HTMLAttributes<HTMLElement>["onpointerleave"];
            onfocus?: HTMLAttributes<HTMLElement>["onfocus"];
            onblur?: HTMLAttributes<HTMLElement>["onblur"];
            "aria-describedby"?: string;
            value?: string;
          };
        },
      ]
    >;
    /**
     * A reference to the popover content element. Use `showPopover()` / `hidePopover()` to
     * programmatically control visibility.
     */
    ref?: HTMLElement | null;
    /**
     * Preferred position of the popover relative to its trigger. Supports one or two
     * position-area keywords such as `top`, `top left`, or `block-start inline-end`.
     */
    position?: string;
    /**
     * Whether the popover should show an arrow pointing to the trigger.
     * The arrow is implemented using a CSS pseudo-element, so it will be automatically
     * colored and clipped to match the popover content. The size of the arrow can be
     * adjusted using the `--popover-arrow-size` custom property on the popover content element.
     */
    hasArrow?: boolean;
  }

  let {
    children,
    trigger,
    ref = $bindable(null),
    position = "top",
    hasArrow = true,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

{@render trigger?.({
  props: {
    popovertarget: `popover-${id}`,
    style: `anchor-name: --popover-${id}`,
    ["data-popover-trigger"]: true,
    type: "button",
  },
})}

<div
  class="popover-content"
  id="popover-{id}"
  popover="auto"
  bind:this={ref}
  data-position={position}
  style:--_popover-anchor="--popover-{id}"
  style:--popover-position={position}
  data-has-arrow={hasArrow}
  style:--popover-arrow-size={hasArrow ? "8px" : "0px"}
  {...rest}
>
  {@render children?.()}
</div>

<style>
  @layer runative.components {
    @property --popover-arrow-size {
      syntax: "<length>";
      initial-value: 8px;
      inherits: true;
    }

    @property --popover-offset {
      syntax: "<length>";
      initial-value: 0px;
      inherits: true;
    }

    @property --popover-margin-block-start {
      syntax: "<length>";
      initial-value: 0px;
      inherits: false;
    }

    @property --popover-margin-block-end {
      syntax: "<length>";
      initial-value: 0px;
      inherits: false;
    }

    @property --popover-margin-inline-start {
      syntax: "<length>";
      initial-value: 0px;
      inherits: false;
    }

    @property --popover-margin-inline-end {
      syntax: "<length>";
      initial-value: 0px;
      inherits: false;
    }

    .popover-content {
      /* Public hooks fall back to private defaults (STYLE.md §1). Consumers set
  		   the unprefixed vars; the component only ever reads the `_` ones. */
      --_popover-background: var(--popover-background, var(--color-surface));
      --_popover-color: var(--popover-color, var(--color-text));
      --_popover-border: var(--popover-border, none);
      --_popover-border-radius: var(--popover-border-radius, 1rem);
      --_popover-padding: var(--popover-padding, 0.5em);
      --_popover-inline-padding: var(--popover-inline-padding, 0.5em);
      --_popover-width: var(--popover-width, auto);

      /* Track knobs for a `.layout` grid nested inside the popover (e.g. dropdown
  		   menus). The grid gutter reuses the popover's inline padding so the two
  		   stay in lockstep; the :has() rule below hands inline spacing to the grid
  		   so full-width breakouts still reach the popover's true edge. Inherited
  		   values are inert when there is no nested grid. */
      --minimum-content-padding: var(--_popover-inline-padding);
      --full-max-width: min-content;
      --content-max-width: 100%;

      --_popover-arrow-offset: 1px;
      --popover-margin-block-start: 0px;
      --popover-margin-block-end: 0px;
      --popover-margin-inline-start: 0px;
      --popover-margin-inline-end: 0px;

      position: fixed;
      inset: auto;
      margin: 0;
      position-anchor: var(--custom-anchor, var(--_popover-anchor));
      position-area: var(--popover-position);
      /* position-try: --popover-top, --popover-bottom, --popover-left, --popover-right; */
      /* Also include the renamed property for Chrome 125-128 compatibility */
      position-try-fallbacks: var(
        --popover-custom-fallbacks,
        --popover-top,
        --popover-bottom,
        --popover-left,
        --popover-right
      );

      overflow: visible;
      clip-path: inset(var(--_popover-arrow-offset)) margin-box;
      background: var(--_popover-background);
      color: var(--_popover-color);
      inline-size: var(--_popover-width);
      border: var(--_popover-border);
      padding: var(--_popover-padding);
      border-radius: var(--_popover-border-radius);
      margin-block-start: var(--popover-margin-block-start);
      margin-block-end: var(--popover-margin-block-end);
      margin-inline-start: var(--popover-margin-inline-start);
      margin-inline-end: var(--popover-margin-inline-end);

      &[data-has-arrow="true"]::before {
        content: "";
        position: absolute;
        z-index: -1;
        /* vertical tether (popover above/below trigger) */
        inset: calc(-1 * var(--popover-arrow-size)) calc(50% - var(--popover-arrow-size));
        background: inherit;
        clip-path: polygon(
          0 var(--popover-arrow-size),
          50% 0,
          100% var(--popover-arrow-size),
          100% calc(100% - var(--popover-arrow-size)),
          50% 100%,
          0 calc(100% - var(--popover-arrow-size))
        );
      }

      &[data-has-arrow="true"]::after {
        content: "";
        position: absolute;
        z-index: -1;
        /* horizontal tether (popover left/right of trigger) */
        inset: calc(50% - var(--popover-arrow-size)) calc(-1 * var(--popover-arrow-size));
        background: inherit;
        clip-path: polygon(
          0 var(--popover-arrow-size),
          var(--popover-arrow-size) 0,
          calc(100% - var(--popover-arrow-size)) 0,
          100% 50%,
          calc(100% - var(--popover-arrow-size)) 100%,
          var(--popover-arrow-size) 100%
        );
      }
    }

    /* A nested layout grid owns inline spacing via its gutter, so the box yields
  	   its inline padding — full-width breakouts reach the popover's true edge. */
    .popover-content:has(:global(.layout)) {
      padding-inline: 0;
    }

    /* No arrow: remove the clip-path inset (--popover-arrow-size already zeroed via inline style) */
    .popover-content:not([data-has-arrow="true"]) {
      clip-path: none;
    }

    .popover-content:is(
      [data-position~="top"],
      [data-position*="block-start"],
      [data-position*="y-start"]
    ) {
      --popover-margin-block-end: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
    }

    /* Popover below trigger */
    .popover-content:is(
      [data-position~="bottom"],
      [data-position*="block-end"],
      [data-position*="y-end"]
    ) {
      --popover-margin-block-start: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
    }

    .popover-content:is(
        [data-position~="left"],
        [data-position*="inline-start"],
        [data-position*="x-start"]
      ):not(
        :is(
          [data-position~="top"],
          [data-position~="bottom"],
          [data-position*="block-"],
          [data-position*="y-start"],
          [data-position*="y-end"]
        )
      ) {
      /* Popover left of trigger */
      --popover-margin-inline-end: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
    }

    .popover-content:is(
        [data-position~="right"],
        [data-position*="inline-end"],
        [data-position*="x-end"]
      ):not(
        :is(
          [data-position~="top"],
          [data-position~="bottom"],
          [data-position*="block-"],
          [data-position*="y-start"],
          [data-position*="y-end"]
        )
      ) {
      /* Popover right of trigger */
      --popover-margin-inline-start: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
    }

    @position-try --popover-top {
      position-area: top;
      margin-block-end: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
      margin-block-start: 0px;
      margin-inline-start: 0px;
      margin-inline-end: 0px;
    }

    @position-try --popover-bottom {
      position-area: bottom left;
      margin-block-start: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
      margin-block-end: 0px;
      margin-inline-start: 0px;
      margin-inline-end: 0px;
    }

    @position-try --popover-left {
      position-area: left;
      margin-inline-end: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
      margin-block-start: 0px;
      margin-block-end: 0px;
      margin-inline-start: 0px;
    }

    @position-try --popover-right {
      position-area: right;
      margin-inline-start: calc(var(--popover-arrow-size) + var(--popover-offset, 0px));
      margin-block-start: 0px;
      margin-block-end: 0px;
      margin-inline-end: 0px;
    }
  }
</style>
