<script lang="ts" module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import Table from "./Table.svelte";
  import TableRow from "./TableRow.svelte";
  import TableHead from "./TableHead.svelte";
  import TableCell from "./TableCell.svelte";

  const { Story } = defineMeta({
    title: "Components/Table",
    component: Table,
    tags: ["autodocs"],
  });
</script>

<Story name="Basic Table">
  {#snippet template()}
    <Table>
      <thead>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Age</TableHead>
        </TableRow>
      </thead>
      <tbody>
        <TableRow>
          <TableCell>Jane Doe</TableCell>
          <TableCell>42</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>John Doe</TableCell>
          <TableCell>36</TableCell>
        </TableRow>
      </tbody>
    </Table>
  {/snippet}
</Story>
