import type { Attachment } from "svelte/attachments";
import { on } from "svelte/events";

export interface InterestOptions {
  /** Shared key linking an `interestFor` invoker to its `interestTarget`. */
  id: string;
  /**
   * Invokers sharing a group skip `delayStart` while any member of the group is
   * (or was just) active — the mega-menu "popover follows you" behaviour, i.e. the
   * `p:has(button:interest-source) button { interest-delay-start: 0s }` pattern.
   */
  group?: string;
  /**
   * Delay in milliseconds before the interest is considered active after the invoker is engaged.
   */
  delayStart?: number;
  /**
   * Delay in milliseconds before the interest is considered inactive after the invoker is disengaged.
   */
  delayEnd?: number;
  /** Auto-toggle the target when it carries a `popover` attribute. */
  popover?: boolean;
  /**
   * Callback invoked when the interest is gained.
   */
  onInterest?: (event: InterestEvent) => void;
  /**
   * Callback invoked when the interest is lost.
   */
  onLoseInterest?: (event: InterestEvent) => void;
}

export type InterestEvent = CustomEvent<{
  source: HTMLElement;
  target?: HTMLElement;
}>;

interface Entry {
  invoker?: HTMLElement;
  target?: HTMLElement;
  options: ResolvedOptions;
  timer?: ReturnType<typeof setTimeout>;
  active: boolean;
}

// eslint-disable-next-line svelte/prefer-svelte-reactivity
const entries = new Map<string, Entry>();
// eslint-disable-next-line svelte/prefer-svelte-reactivity
const groupHot = new Map<string, number>();

const GROUP_WINDOW = 500;

const defaultOptions = {
  delayStart: 200,
  delayEnd: 200,
  popover: true,
};

/** Options with the defaults applied, so the delays are always numbers. */
type ResolvedOptions = InterestOptions & typeof defaultOptions;

function entry(id: string, options?: ResolvedOptions): Entry {
  const existing = entries.get(id);
  if (existing) {
    if (options) existing.options = options;
    return existing;
  }
  const created: Entry = { options: options ?? { id, ...defaultOptions }, active: false };
  entries.set(id, created);
  return created;
}

function dispatch(e: Entry, type: "interest" | "loseinterest") {
  if (!e.invoker) return;
  const event: InterestEvent = new CustomEvent(type, {
    detail: { source: e.invoker, target: e.target },
    bubbles: true,
  });
  e.invoker.dispatchEvent(event);
  if (type === "interest") e.options.onInterest?.(event);
  else e.options.onLoseInterest?.(event);
}

function mark(el: HTMLElement | undefined, active: boolean) {
  if (!el) return;
  el.toggleAttribute("data-interest-active", active);
}

function setActive(e: Entry, active: boolean) {
  if (e.active === active) return;
  e.active = active;
  mark(e.invoker, active);
  mark(e.target, active);

  const { group, popover = true } = e.options;
  if (group) groupHot.set(group, Date.now());
  if (popover && e.target?.popover) {
    if (active) e.target.showPopover();
    else e.target.hidePopover();
  }

  dispatch(e, active ? "interest" : "loseinterest");
}

function gain(id: string) {
  const e = entry(id);
  clearTimeout(e.timer);
  if (e.active) return;

  const { group, delayStart } = e.options;
  const hot = group && Date.now() - (groupHot.get(group) ?? 0) < GROUP_WINDOW;
  const delay = hot ? 0 : delayStart;

  if (delay <= 0) setActive(e, true);
  else e.timer = setTimeout(() => setActive(e, true), delay);
}

function lose(id: string) {
  const e = entry(id);
  clearTimeout(e.timer);
  if (!e.active) return;
  e.timer = setTimeout(() => setActive(e, false), e.options.delayEnd);
}
/**
 * Attaches an interest invoker to the specified element
 * @param options The options to pass to the interest invoker like for example the timer
 * @returns A svelte attachment which you can attach to elements and components
 */
export function interestFor(options: InterestOptions): Attachment<HTMLElement> {
  const resolved: ResolvedOptions = { ...defaultOptions, ...options };
  return (invoker) => {
    const { id } = resolved;
    const e = entry(id, resolved);
    e.invoker = invoker;

    invoker.setAttribute("data-interest-source", "");
    mark(invoker, e.active);

    const off = [
      on(invoker, "pointerenter", (e) => e.pointerType !== "touch" && gain(id), {
        passive: true,
      }),
      on(invoker, "pointerleave", () => lose(id), { passive: true }),
      on(invoker, "focus", () => gain(id), { passive: true }),
      on(invoker, "blur", () => lose(id), { passive: true }),
    ];

    return () => {
      for (const fn of off) fn();
      clearTimeout(e.timer);
      invoker.removeAttribute("data-interest-source");
      if (e.invoker === invoker) e.invoker = undefined;
      if (!e.target) entries.delete(id);
    };
  };
}
/**
 * Attaches an interest target to the specified element
 * @param id the id of the invoker
 * @returns A svelte attachment which you can attach to elements and components
 */
export function interestTarget(id: string): Attachment<HTMLElement> {
  return (target) => {
    const e = entry(id);
    e.target = target;

    target.setAttribute("data-interest-target", "");
    mark(target, e.active);

    const off = [
      on(target, "pointerenter", () => gain(id), { passive: true }),
      on(target, "pointerleave", () => lose(id), { passive: true }),
      on(target, "focusin", () => gain(id), { passive: true }),
      on(target, "focusout", () => lose(id), { passive: true }),
    ];

    return () => {
      for (const fn of off) fn();
      target.removeAttribute("data-interest-target");
      if (e.target === target) e.target = undefined;
      if (!e.invoker) entries.delete(id);
    };
  };
}
