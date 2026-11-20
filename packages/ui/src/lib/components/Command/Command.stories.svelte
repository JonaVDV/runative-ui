<script lang="ts" module>
  import Command from "./Command.svelte";
  import CommandInput from "./CommandInput.svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import CommandItem from "./CommandItem.svelte";
  import CalendarIcon from "~icons/lucide/calendar";
  import EmojiIcon from "~icons/lucide/smile";
  import ProfileIcon from "~icons/lucide/user";
  import CreditCardIcon from "~icons/lucide/credit-card";
  import SettingsIcon from "~icons/lucide/settings";
  import CalculatorIcon from "~icons/lucide/calculator";
  import Kbd from "$lib/components/Kbd/Kbd.svelte";
  import { cmd } from "$lib/components/Kbd/Kbd.svelte";
  import CommandGroup from "./CommandGroup.svelte";
  import Separator from "$lib/components/Separator/Separator.svelte";

  const { Story } = defineMeta({
    title: "Components/Command",
    component: Command,
  });
</script>

<Story name="Default">
  {#snippet template()}
    <Command>
      <CommandInput placeholder="Type a command or search..." />
      <CommandGroup label="Suggestions">
        <CommandItem onselect={() => console.log("clicked")} value="calendar">
          <CalendarIcon />
          <span> Calendar </span>
        </CommandItem>
        <CommandItem onselect={() => console.log("clicked")} value="search-emoji">
          <EmojiIcon />
          <span> Search Emoji </span>
        </CommandItem>
        <CommandItem onselect={() => console.log("clicked")} value="calculator">
          <CalculatorIcon />
          <span> Calculator </span>
        </CommandItem>
      </CommandGroup>
      <Separator />
      <CommandGroup label="Settings">
        <CommandItem onselect={() => console.log("clicked")} value="profile">
          <ProfileIcon />
          <span> Profile </span>
        </CommandItem>
        <CommandItem onselect={() => console.log("clicked")} value="billing">
          <CreditCardIcon />
          <span> Billing </span>
        </CommandItem>
        <CommandItem onselect={() => console.log("clicked")} value="settings" href="/settings">
          <SettingsIcon />
          <span> Settings </span>
          <Kbd
            --kbd-background="transparent"
            --kbd-color="currentColor"
            --kbd-font-size="0.8em"
            style="margin-inline-start: auto;"
            class="">{cmd} + S</Kbd
          >
        </CommandItem>
      </CommandGroup>
    </Command>
  {/snippet}
</Story>
