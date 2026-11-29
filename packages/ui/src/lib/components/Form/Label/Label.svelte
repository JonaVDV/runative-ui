<script lang="ts">
  import type { HTMLLabelAttributes } from "svelte/elements";
  import Text from "../../Text/Text.svelte";
  import type { TextVariant } from "../../../types";

  interface LabelProps extends HTMLLabelAttributes {
    /** Visual variant, resolved against styles/variants/text.css. */
    variant?: TextVariant;
  }

  let { variant = "label", children, ...rest }: LabelProps = $props();
</script>

<Text as="label" {variant} {...rest}>
  {@render children?.()}
</Text>
