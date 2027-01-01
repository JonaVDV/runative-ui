/**
 * Variant registries. Each interface's keys are the allowed names for one prop;
 * the values are unused. Add your own by augmenting the module (the same trick
 * as SvelteKit's `App.Locals`), then style them in CSS:
 *
 * ```ts
 * // src/runative.d.ts
 * declare module "@runative/ui" {
 *   interface ButtonVariants { pill: true }
 *   interface HeadingVariants { display: true }
 * }
 * export {};
 * ```
 *
 * ```css
 * .button[data-variant="pill"] { --button-border-radius: 999px; }
 * ```
 */

export interface ButtonVariants {
  primary: true;
  secondary: true;
  ghost: true;
  outline: true;
  danger: true;
  /**
   * @deprecated use "none" instead
   */
  stripped: true;
  none: true;
}
export interface ButtonSizes {
  icon: true;
  small: true;
  large: true;
}

export interface BadgeVariants {
  default: true;
  success: true;
  warning: true;
  danger: true;
  info: true;
}

export interface AlertVariants {
  default: true;
  success: true;
  warning: true;
  danger: true;
  info: true;
}

export interface ToggleVariants {
  default: true;
}
export interface ToggleGroupVariants {
  default: true;
  segmented: true;
}
export interface ToggleSizes {
  sm: true;
  md: true;
  lg: true;
}

/** Built-ins match the heading levels, so `variant` defaults to `level`. */
export interface HeadingVariants {
  h1: true;
  h2: true;
  h3: true;
  h4: true;
  h5: true;
  h6: true;
}

export interface TextVariants {
  p: true;
  strong: true;
  em: true;
  small: true;
  lead: true;
  muted: true;
  label: true;
}

export type ButtonVariant = keyof ButtonVariants;
export type ButtonSize = keyof ButtonSizes;
export type BadgeVariant = keyof BadgeVariants;
export type AlertVariant = keyof AlertVariants;
export type ToggleVariant = keyof ToggleVariants;
export type ToggleSize = keyof ToggleSizes;
export type ToggleGroupVariant = keyof ToggleGroupVariants;
/** `"none"` opts out of variant styling; it isn't a variant itself. */
export type HeadingVariant = keyof HeadingVariants | "none";
export type TextVariant = keyof TextVariants | "none";
