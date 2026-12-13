# Runative UI

We control the layout, you control the styles.

## What is this

Runative UI is a Svelte 5 component library built on web standards and designed to be highly customizable through CSS variables. giving you the power of the native web platform while still providing a set of ready-to-use UI components. Accordions are `<details>` elements, Modals use the `<dialog>` element, and popovers use the Popover API in combination with css anchor positioning.

The name is derived from "runes + native": Svelte 5's runes for state, the platform for everything else.

Most component libraries i see tend to reimplement native browser behavior in JavaScript and then spend a lot of time trying to make it accessible with aria attributes. While this approach works, it pulls in complexity and it requires JavaScript to work, even for basic interactions that the browser can handle natively.

Runative ui starts from a native html element and only writes code where the platform falls short - which increasingly is layout. this approach has a name and is our tagline: **We control the layout, you control the styles.**. You get a solid, responsive, accessible structural foundation, not a theme.

## Why Runative UI

### The browser already does most of it.

Let me give you an example. this is a snippet of 2 accordions where only one panel can be open at a time:

```svelte
<Accordion title="First" name="faq">One</Accordion>
<Accordion title="Second" name="faq">Two</Accordion>
```

it has full keyboard support, and correct screen reader behavior out of the box. and that is by just using the name attribute on a details element. No open state, no `aria-expanded`, no click handler, no focus management, it works with JavaScript disabled. So many libraries ship 100+ lines just for this basic functionality.

### Layout was always the hard part

While some functionalities of certain components can be pretty complex, everyone who has had a design given to them by a way too ambitious designer knows that layout is often the hardest part to get right. Lets say a designer has asked _you_ to create a sidebar that collapses to icons with a smooth transition, a content area that stays readable next to it and a header that spans the full width of the page.

That is quite a tough layout to get right, and it often requires a deep understanding of CSS, flexbox, grid, and responsive design principles. Let's look at how we can approach this layout problem using Runative UI's philosophy of controlling the layout while allowing you to control the styles.

```svelte
<Shell modules={["header", "sidebar", "content"]} bind:collapsed>
  {#snippet header({ toggleSidebar })}
    ...
  {/snippet}

  {#snippet sidebar()}
    ...
  {/snippet}
</Shell>
```

There are no media queries required to make this layout responsive. The shell is made up of a set of grid columns that can automatically calculate their needed room based on the content and available space. in order to switch values based on the available space, we use calculations to create css booleans that can be used in our styles to conditionally apply different values.

### Taking advantage of new platform features

Runative UI leverages features like `closedby`, `field-sizing`, `anchor-name`, `@property` and container queries today. the support for these features is pretty good nowadays, and the ones that are not have fallbacks we can take advantage of. A dialog without `closedby` still closes on Escape and via a close button; field-sizing still sizes correctly. it just does not grow as you type in unsupported browsers. See [Browser support](#browser-support) for the full table.

Adopting these features now gives us a huge advantage: the features that are missing support can be allowed to improve over time as browser support catches up. which lets us do more with less

## Installation

1. Install the package using your favorite package manager.

```sh
npm install @runative/ui
```

```sh
pnpm add @runative/ui
```

```sh
bun add @runative/ui
```

```sh
yarn add @runative/ui
```

2. Import the stylesheet once, at the root of your app. Do not skip this — the components read their base values from it.

```svelte
<!-- src/routes/+layout.svelte -->
<script>
  import "@runative/ui/styles";
</script>
```

3. Import the components you need into your Svelte files.

```svelte
<script>
  import { Button } from "@runative/ui";
</script>

<Button>Click me</Button>
```

## Styling your components

Internally runative UI uses CSS variables for styling. however we use a special naming convention for these variables to ensure they are scoped correctly and do not conflict with other styles in your application. a styling property may look something like this:

```css
--_button-background-color: var(--button-background-color, <fallback>);
```

this makes sure that runative ui can safely do computations on internal variables without touching yours. and it means we can avoid scoping issues that could arise from conflicting variable names.

in order to style your components, you have 3 options:

1. Override the CSS variables in one of the global stylesheets of your application.
   for example, you could create a `global.css` file in your project and add the following:

```css
:root {
  --button-background-color: #007bff;
  --button-text-color: #ffffff;
}
```

2. Use the CSS variables directly within your component's style block.

this can be done by using the `:global` selector to target the component's class and override the CSS variables within the component's style block.

```svelte
<Button class="my-button">Click me</Button>

<style>
  :global(.my-button) {
    --button-background-color: #28a745;
    --button-text-color: #ffffff;
  }
</style>
```

this however is not ideal because it uses the global scope, which can lead to conflicts and unintended side effects if multiple components or parts of your application use the same class names.

what i prefer is either this:

```svelte
<div class="wrapper">
  <Button>Click me</Button>
</div>

<style>
  .wrapper {
    --button-background-color: #28a745;
    --button-text-color: #ffffff;
  }
</style>
```

or this:

```svelte
<Button --button-background-color="#28a745" --button-text-color="#ffffff">Click me</Button>
```

this solves the issue of global styling and it makes sure that your styles can be scoped to different levels from individual components to larger sections of your application.
it also means you can take an individual component and style it independently of the rest of your application, giving you more granular control over your UI. you would be surprised at how much this actually comes up in real-world projects.

### Using Tailwind

Runative is built around custom properties, Which means that while adding classes to components works, it's not the intended route, however when using Tailwind you are required to do this. When using Tailwind with runative ui you should think of Tailwind as an escape hatch. if a component does not provide styling options for that specific property.

To add Tailwind to your project make sure to use `@layer runative` at the top of the file like this:

```css
@layer theme, base, runative, components, utilities;

@import "tailwindcss";
```

This puts runative above Tailwind's preflight, so it does not reset the components, and below Tailwind's utilities, so `class="bg-red-500"` still wins.

### Limitations

One thing you need to watch out for when using this approach is that when applying things through the `.selector > *` pattern, the styles may not cascade as expected when using the custom property syntax for styling individual components. e.g:

```svelte
<div class="wrapper">
  <Button --button-background-color="#28a745" --button-text-color="#ffffff">Click me</Button>
</div>
```

This is because svelte wraps the component in a `<svelte-css-wrapper style="display: contents">` element in order to apply the styles, which interferes with the normal CSS cascade and prevents certain styles from being applied. if this occurs, you may need to apply styles directly to the component using the style attribute, or use a wrapper element around the component to scope the styles appropriately.

## Browser Support

Runative ui relies on some modern browser features, like anchor positioning, field-sizing, closedby, container queries, and more. In general we chose features that have either support that is widely available, is in all browsers and has a support percentage of 90% or higher. or features that have a good enough polyfill available such as anchor positioning.

Below is a table of the features that degrade gracefully with polyfills or will just degrade to not being there in unsupported browsers.

| Feature            | Degrades to                 | Notes                                                                                                  |
| ------------------ | --------------------------- | ------------------------------------------------------------------------------------------------------ |
| Anchor positioning | Anchor positioning polyfill | Requires JavaScript to be enabled for the polyfill to work otherwise it will ignore anchor positioning |
| Field-sizing       | Default browser behavior    | the places where field-sizing is used will fall back to the default browser behavior                   |
| Closedby           | nothing                     | the dialog will not close when clicking outside of it, but the escape key will still work              |
| Container queries  | Nothing                     | container queries will not apply, but they are used rather sparingly                                   |
| @property          | Default browser behavior    | @property is primarily for animating custom properties and controlling when they recalculate.          |

## Philosophies

[Philosophies](https://github.com/JonaVDV/runative-ui/blob/main/PHILOSOPHIES.md)
