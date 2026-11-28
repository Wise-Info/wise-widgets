import { LitElement, type PropertyValues } from 'lit';

import { formatIssue, type WiIssue } from './normalize';
import type {
  AnyWiSpec,
  WiEventDetail,
  WiPropsInput,
  WiPropsResolved,
} from './spec';

interface ResolveCache {
  input: Record<string, unknown>;
  props: unknown;
  issues: WiIssue[];
}

/**
 * Runtime base shared by every WiElement(spec) class. Not used directly:
 * `WiElement(spec)` returns a subclass that carries the spec and Lit
 * `static properties`.
 */
export class WiElementBase<S extends AnyWiSpec> extends LitElement {
  /** Set by WiElement(spec). */
  static wiSpec: AnyWiSpec;

  private __wiCache?: ResolveCache;
  private __wiWarned?: Set<string>;

  constructor() {
    super();
    const spec = (this.constructor as typeof WiElementBase).wiSpec;
    // Field defaults (so enum/boolean defaults reflect to host attributes).
    for (const [key, value] of Object.entries(spec.defaults)) {
      (this as Record<string, unknown>)[key] =
        value && typeof value === 'object' ? structuredClone(value) : value;
    }
  }

  /** The spec this element was built from. */
  get spec(): S {
    return (this.constructor as typeof WiElementBase).wiSpec as S;
  }

  /**
   * Normalized, fully typed props. Memoized: recomputed only when a prop
   * field changed. Prefer `this.props.x` over `this.x` in render/handlers.
   */
  get props(): WiPropsResolved<S> {
    return this.__wiResolve().props as WiPropsResolved<S>;
  }

  protected override willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const { issues } = this.__wiResolve();
    this.__wiWarn(issues);
  }

  /** Dispatch a declared event (bubbles + composed) with a typed detail. */
  protected emit<K extends keyof S['events'] & string>(
    name: K,
    detail: WiEventDetail<S, K>,
  ): boolean {
    return this.dispatchEvent(
      new CustomEvent(name, { bubbles: true, composed: true, detail }),
    );
  }

  private __wiResolve(): ResolveCache {
    const self = this as unknown as Record<string, unknown>;
    const spec = this.spec;
    const input: Record<string, unknown> = {};
    for (const key of spec.keys) input[key] = self[key];

    const cache = this.__wiCache;
    if (cache && spec.keys.every((k) => Object.is(cache.input[k], input[k]))) {
      return cache;
    }
    const { props, issues } = spec.resolve(input);
    this.__wiCache = { input, props, issues };
    return this.__wiCache;
  }

  /** Log each distinct issue once per element instance. */
  private __wiWarn(issues: WiIssue[]) {
    if (!issues.length) return;
    this.__wiWarned ??= new Set();
    for (const issue of issues) {
      const key = `${issue.prop}\u0000${formatIssue(issue)}`;
      if (this.__wiWarned.has(key)) continue;
      this.__wiWarned.add(key);
      console.warn(formatIssue(issue));
    }
  }
}

/** Instance fields: one per prop, typed with the prop's input type. */
export type WiPropFields<S extends AnyWiSpec> = {
  -readonly [K in keyof WiPropsInput<S>]-?: WiPropsInput<S>[K];
};

export type WiElementInstance<S extends AnyWiSpec> = WiElementBase<S> &
  WiPropFields<S>;

export type WiElementClass<S extends AnyWiSpec> = Pick<
  typeof WiElementBase,
  keyof typeof WiElementBase
> & {
  new (): WiElementInstance<S>;
  prototype: WiElementInstance<S>;
};

/**
 * Build a LitElement base class from a spec.
 *
 * ```ts
 * @customElement('wi-button')
 * export class WiButton extends WiElement(wiButtonSpec) {
 *   override render() { const p = this.props; ... }
 * }
 * ```
 */
export function WiElement<S extends AnyWiSpec>(spec: S): WiElementClass<S> {
  class Element extends WiElementBase<S> {
    static override wiSpec: AnyWiSpec = spec;
    static override properties = spec.properties;
  }
  return Element as unknown as WiElementClass<S>;
}
