<script lang="ts">
  import {
    Alert,
    Badge,
    Button,
    Card,
    Empty,
    Heading,
    Item,
    Kbd,
    Separator,
    Skeleton,
    Text,
  } from "@runative/ui";
</script>

<Heading level="h1">runative-ui</Heading>
<Text>A dependency-free Svelte 5 component library.</Text>

<section class="section">
  <Heading level="h2">Button</Heading>
  <div class="row">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="danger">Danger</Button>
    <Button variant="primary" disabled>Disabled</Button>
    <Button variant="primary" as="link" href="#button">As link</Button>
  </div>
  <div class="row">
    <Button variant="primary" size="small">Small</Button>
    <Button variant="primary">Default</Button>
    <Button variant="primary" size="large">Large</Button>
  </div>
</section>

<section class="section">
  <Heading level="h2">Badge</Heading>
  <div class="row">
    <Badge>Default</Badge>
    <Badge variant="success">Success</Badge>
    <Badge variant="warning">Warning</Badge>
    <Badge variant="error">Error</Badge>
    <Badge variant="info">Info</Badge>
  </div>
</section>

<section class="section">
  <Heading level="h2">Alert</Heading>
  <Alert>A default alert.</Alert>
  <Alert variant="success">Saved.</Alert>
  <Alert variant="warning">Your trial ends soon.</Alert>
  <Alert variant="error">
    Could not save.
    {#snippet actions()}
      <Button variant="ghost" size="small">Retry</Button>
    {/snippet}
  </Alert>
</section>

<section class="section">
  <Heading level="h2">Card</Heading>
  <Card>
    {#snippet header()}
      <Heading level="h3">Card title</Heading>
    {/snippet}
    <Text>Body content sits in the default slot.</Text>
    {#snippet footer()}
      <Button variant="primary" size="small">Confirm</Button>
    {/snippet}
  </Card>
</section>

<section class="section">
  <Heading level="h2">Typography</Heading>
  <Heading level="h1">Heading one</Heading>
  <Heading level="h2">Heading two</Heading>
  <Heading level="h3">Heading three</Heading>
  <Text>Body text.</Text>
  <Text variant="small">Small text.</Text>
</section>

<section class="section">
  <Heading level="h2">Item, Separator, Kbd, Skeleton</Heading>
  <Item>An item row</Item>
  <Separator />
  <Text>Press <Kbd>K</Kbd> to open the command menu.</Text>
  <Skeleton />
</section>

<section class="section">
  <Heading level="h2">Empty</Heading>
  <Empty>
    <Text>No results.</Text>
  </Empty>
</section>
