<script lang="ts" module>
  import { DropdownMenu, Separator } from "$lib";
  import { Button } from "$lib/components/Button";
  import * as Dropdown from "$lib/components/DropdownMenu";
  import ButtonGroup from "./ButtonGroup.svelte";
  import { Input } from "$lib/components/Form/Input";
  import * as InputGroup from "$lib/components/Form/InputGroup";
  import Search from "~icons/lucide/search";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import Archive from "~icons/lucide/archive";
  import ArrowLeft from "~icons/lucide/arrow-left";
  import CalendarPlus from "~icons/lucide/calendar-plus";
  import Clock from "~icons/lucide/clock";
  import ListFilter from "~icons/lucide/list-filter";
  import MailCheck from "~icons/lucide/mail-check";
  import MoreHorizontal from "~icons/lucide/ellipsis";
  import Tag from "~icons/lucide/tag";
  import Trash2 from "~icons/lucide/trash-2";
  import Minus from "~icons/lucide/minus";
  import Plus from "~icons/lucide/plus";

  const { Story } = defineMeta({
    title: "Components/Button Group",
    component: ButtonGroup,
    parameters: {
      layout: "centered",
    },
    tags: ["autodocs"],
  });
</script>

<Story name="Default">
  {#snippet template()}
    <ButtonGroup>
      <ButtonGroup class="hidden sm:flex">
        <Button variant="outline" size="icon" aria-label="Go Back">
          <ArrowLeft />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Report</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Snooze</Button>
        <DropdownMenu.Root>
          {#snippet trigger({ props })}
            <Button {...props} variant="outline" size="icon" aria-label="More Options">
              <MoreHorizontal />
            </Button>
          {/snippet}
          <DropdownMenu.Group label="">
            <DropdownMenu.Item>
              <MailCheck />
              Mark as Read
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <Archive />
              Archive
            </DropdownMenu.Item>
          </DropdownMenu.Group>
          <Separator />
          <DropdownMenu.Group label="">
            <DropdownMenu.Item>
              <Clock />
              Snooze
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <CalendarPlus />
              Add to Calendar
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <ListFilter />
              Add to List
            </DropdownMenu.Item>
            <DropdownMenu.Submenu>
              {#snippet label()}
                <Tag />
                Label As...
              {/snippet}
              <DropdownMenu.Radio name="test-1" value="personal">Personal</DropdownMenu.Radio>
              <DropdownMenu.Radio name="test-2" value="work">Work</DropdownMenu.Radio>
              <DropdownMenu.Radio name="test-3" value="other">Other</DropdownMenu.Radio>
            </DropdownMenu.Submenu>
          </DropdownMenu.Group>
          <Separator />
          <DropdownMenu.Group label="">
            <DropdownMenu.Item>
              <Trash2 />
              Trash
            </DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Root>
      </ButtonGroup>
    </ButtonGroup>
  {/snippet}
</Story>
<Story name="Vertical">
  {#snippet template()}
    <ButtonGroup orientation="vertical">
      <Button variant="outline" size="icon" aria-label="Increase">
        <Plus />
      </Button>
      <Button variant="outline" size="icon" aria-label="Decrease">
        <Minus />
      </Button>
    </ButtonGroup>
  {/snippet}
</Story>

<Story name="With separator">
  {#snippet template()}
    <ButtonGroup>
      <Button variant="secondary">Copy</Button>
      <Separator orientation="vertical" />
      <Button variant="secondary">Paste</Button>
    </ButtonGroup>
  {/snippet}
</Story>

<Story name="With input">
  {#snippet template()}
    <ButtonGroup>
      <ButtonGroup>
        <Input placeholder="Search..." aria-label="Search" />
        <Button variant="outline" size="icon" aria-label="Search"><Search /></Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup.Root>
          <Input placeholder="Send a message..." aria-label="Message" />
        </InputGroup.Root>
        <Button variant="outline">Send</Button>
      </ButtonGroup>
    </ButtonGroup>
  {/snippet}
</Story>
