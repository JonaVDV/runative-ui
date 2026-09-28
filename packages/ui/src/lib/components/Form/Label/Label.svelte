<script lang="ts">
  import type { HTMLLabelAttributes } from "svelte/elements";
  import Text, { type TextVariant } from "../../Text/Text.svelte";

  interface LabelProps extends HTMLLabelAttributes {
    /** Visual variant, resolved against styles/variants/text.css. */
    variant?: TextVariant;
  }

  let { variant = "label", children, ...rest }: LabelProps = $props();
</script>

<Text as="label" {variant} {...rest}>
  {@render children?.()}
</Text>
