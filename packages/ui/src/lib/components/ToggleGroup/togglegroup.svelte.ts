import { createContext } from "svelte";

const [getContext, setContext] = createContext<ToggleGroupState>();

export type ToggleGroupOptions = {
  /** string[] when multiple, string ("" = none) otherwise. */
  value: string | string[];
  readonly multiple: boolean;
};

export class ToggleGroupState {
  #options: ToggleGroupOptions;

  constructor(options: ToggleGroupOptions) {
    this.#options = options;
  }

  pressed(value: string) {
    const current = this.#options.value;
    return Array.isArray(current) ? current.includes(value) : current === value;
  }

  toggle(value: string) {
    if (!this.#options.multiple) {
      this.#options.value = this.pressed(value) ? "" : value;
      return;
    }
    const current = this.#options.value;
    const list = Array.isArray(current) ? current : [];

    this.#options.value = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  }

  static create(options: ToggleGroupOptions) {
    return setContext(new this(options));
  }

  static get(): ToggleGroupState | undefined {
    try {
      return getContext();
    } catch {
      return undefined;
    }
  }
}
