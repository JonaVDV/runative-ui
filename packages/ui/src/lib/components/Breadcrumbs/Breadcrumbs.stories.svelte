<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, within } from "storybook/test";
  import Breadcrumbs from "./Breadcrumbs.svelte";
  import BreadcrumbsItem from "./BreadcrumbsItem.svelte";
  import DropdownMenu from "$lib/components/DropdownMenu/DropdownMenu.svelte";
  import DropdownItem from "$lib/components/DropdownMenu/DropdownMenuItem.svelte";
  import Button from "$lib/components/Button/Button.svelte";
  import Ellipsis from "~icons/lucide/ellipsis";
  import ChevronRight from "~icons/lucide/chevron-right?raw";

  const { Story } = defineMeta({
    title: "Components/Breadcrumbs",
    component: Breadcrumbs,
    tags: ["autodocs"],
    parameters: {
      layout: "centered",
    },
    args: {},
  });
</script>

<Story
  name="Basic"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    await expect(canvas.getByText("Breadcrumbs")).toHaveAttribute("aria-current", "page");
    await expect(canvas.getAllByRole("link")).toHaveLength(2);
  }}
>
  {#snippet template()}
    <Breadcrumbs>
      <BreadcrumbsItem href="#home">Home</BreadcrumbsItem>
      <BreadcrumbsItem href="#components">Components</BreadcrumbsItem>
      <BreadcrumbsItem current>Breadcrumbs</BreadcrumbsItem>
    </Breadcrumbs>
  {/snippet}
</Story>

<Story name="Collapsed">
  {#snippet template()}
    <Breadcrumbs>
      <BreadcrumbsItem href="#home">Home</BreadcrumbsItem>
      <BreadcrumbsItem>
        <DropdownMenu position="bottom span-right" hasArrow={false}>
          {#snippet trigger({ props })}
            <Button {...props} variant="stripped" size="icon" aria-label="Show hidden levels">
              <Ellipsis aria-hidden="true" stroke="var(--color-text-muted)" />
            </Button>
          {/snippet}
          <DropdownItem href="#docs">Documentation</DropdownItem>
          <DropdownItem href="#themes">Themes</DropdownItem>
          <DropdownItem href="#github">GitHub</DropdownItem>
        </DropdownMenu>
      </BreadcrumbsItem>
      <BreadcrumbsItem href="#components">Components</BreadcrumbsItem>
      <BreadcrumbsItem current>Breadcrumbs</BreadcrumbsItem>
    </Breadcrumbs>
  {/snippet}
</Story>

<Story name="Custom separator">
  {#snippet template()}
    <Breadcrumbs
      --breadcrumbs-separator="url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tcmlnaHQgcHJldmlldy1pY29uIj48cGF0aCBkPSJtOSAxOCA2LTYtNi02Ii8+PC9zdmc+)"
      --breadcrumbs-gap="0.5rem"
    >
      <BreadcrumbsItem href="#home">Home</BreadcrumbsItem>
      <BreadcrumbsItem href="#components">Components</BreadcrumbsItem>
      <BreadcrumbsItem current>Breadcrumbs</BreadcrumbsItem>
    </Breadcrumbs>
  {/snippet}
</Story>
