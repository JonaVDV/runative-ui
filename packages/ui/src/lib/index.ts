/**
 * Public API for `@runative/ui`.
 *
 * Two shapes, matching how the components are authored:
 *   - Single-element components are exported flat:  `import { Button } from "@runative/ui"`
 *   - Multi-part components are exported as a namespace, because their parts are
 *     named generically (`Root`, `Item`, `Group`) and would otherwise collide:
 *     `import { Table } from "@runative/ui"` → `<Table.Root>`, `<Table.Row>`
 */

// -- Single-element components ---------------------------------------------

export { Accordion } from "./components/Accordion";
export { Alert } from "./components/Alert";
export { Avatar } from "./components/Avatar";
export { Badge } from "./components/Badge";
export { Button } from "./components/Button";
export { ButtonGroup } from "./components/ButtonGroup";
export { Card } from "./components/Card";
export { Dialog } from "./components/Dialog";
export { Drawer } from "./components/Drawer";
export { Empty } from "./components/Empty";
export { Heading } from "./components/Heading";
export { HoverCard } from "./components/HoverCard";
export { Item } from "./components/Item";
export { Kbd, cmd, ctrl, alt, shift } from "./components/Kbd";
export { Popover } from "./components/Popover";
export { Separator } from "./components/Separator";
export { Sheet } from "./components/Sheet";
export { Shell } from "./components/Shell";
export { Skeleton } from "./components/Skeleton";
export { Text } from "./components/Text";
export { Toggle } from "./components/Toggle";
export { ToggleGroup } from "./components/ToggleGroup";
export { Tooltip } from "./components/Tooltip";
export {
  Checkbox,
  Input,
  InputGroup,
  Label,
  Progress,
  Radio,
  Range,
  Select,
  Spinner,
  Switch,
  Textarea,
} from "./components/Form/index.js";

// -- Multi-part components -------------------------------------------------

export * as Breadcrumbs from "./components/Breadcrumbs";
export * as Combobox from "./components/Combobox";
export * as Command from "./components/Command";
export * as DropdownMenu from "./components/DropdownMenu";
export * as Sidebar from "./components/Sidebar";
export * as Table from "./components/Table";
export * as Tabs from "./components/Tabs";

// -- Shared types ----------------------------------------------------------

export type * from "./types";

// Not exported yet — unfinished:
//   Pagination (paginationRange omits the left ellipsis and the last page)
//   Navigation (directory is empty)
