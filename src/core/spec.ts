import type { PropertyDeclaration, PropertyDeclarations } from 'lit';
import * as z from 'zod/mini';
import type * as core from 'zod/v4/core';

import {
  type AnySchema,
  enumOptions,
  formatJsonSchemaType,
  kebabCase,
  propKind,
} from './introspect';
import {
  absentValue,
  resolveProp,
  type WiIssue,
  type WiIssueReport,
  type WiNormalizeOptions,
  warnIssues,
} from './normalize';

// ─── Per-prop metadata ───────────────────────────────────────────────────────

/** Lit / catalog metadata that zod itself has no slot for. */
export interface WiPropMeta {
  /** HTML attribute name. Default: kebab-case of the key; `false` for object-ish props. */
  attribute?: string | false;
  /** Reflect property to attribute. Default: true for enum/boolean props. */
  reflect?: boolean;
  /** Mark as required in the JSON Schema (normalize still falls back). */
  required?: boolean;
}

/** Registry for WiPropMeta; kept out of zod's globalRegistry so it never leaks into JSON Schema. */
export const wiPropMeta = z.registry<WiPropMeta>();

export interface WiPropOptions extends WiPropMeta {
  /** Agent-facing description. Ends up in JSON Schema, README and Storybook. */
  description?: string;
}

/**
 * Wrap a zod/mini schema as a component prop.
 * - with `default`  -> z._default(schema, default)
 * - with `required` -> schema as-is
 * - otherwise       -> z.optional(schema)
 */
export function prop<T extends z.ZodMiniType>(
  schema: T,
  options: WiPropOptions & { default: core.util.NoUndefined<z.output<T>> },
): z.ZodMiniDefault<T>;
export function prop<T extends z.ZodMiniType>(
  schema: T,
  options: WiPropOptions & { required: true },
): T;
export function prop<T extends z.ZodMiniType>(
  schema: T,
  options?: WiPropOptions,
): z.ZodMiniOptional<T>;
export function prop(
  schema: z.ZodMiniType,
  options: WiPropOptions & { default?: unknown } = {},
): z.ZodMiniType {
  const { description, attribute, reflect, required } = options;
  const wrapped: z.ZodMiniType =
    'default' in options && options.default !== undefined
      ? z._default(schema, options.default as never)
      : required
        ? schema
        : z.optional(schema);
  // Same instance may be reused (required, no default); clone before tagging.
  const target = wrapped === schema ? schema.clone() : wrapped;
  if (description) target.register(z.globalRegistry, { description });
  if (attribute !== undefined || reflect !== undefined || required) {
    target.register(wiPropMeta, { attribute, reflect, required });
  }
  return target;
}

// ─── Spec types ──────────────────────────────────────────────────────────────

export type WiPropShape = Record<string, AnySchema>;
export type WiEventShape = Record<string, AnySchema>;

export interface WiCssVar {
  description: string;
  /** CSS syntax, e.g. `<length>` or `<color>`. */
  syntax?: string;
  default?: string;
}

type ResolvedOf<P extends WiPropShape> = {
  [K in keyof P]: core.output<P[K]>;
};

export interface WiSpecConfig<P extends WiPropShape, E extends WiEventShape> {
  /** One paragraph for agents: what it is, when to use, when not to. */
  description: string;
  props: P;
  /** Event name -> detail schema. */
  events?: E;
  /** Slot name (`default` for the unnamed slot) -> description. */
  slots?: Record<string, string>;
  /** CSS part name -> description. */
  cssParts?: Record<string, string>;
  /** CSS custom property (with `--`) -> info. */
  cssVars?: Record<string, WiCssVar>;
  /** Cross-prop rules applied after per-prop normalization. Must be pure. */
  derive?: (props: ResolvedOf<P>, report: WiIssueReport) => ResolvedOf<P>;
}

type IsLiteralString<T> = [T] extends [string]
  ? string extends T
    ? false
    : true
  : false;

/** Keys whose resolved type is a finite string union. */
export type WiEnums<P extends WiPropShape> = {
  readonly [K in keyof P as IsLiteralString<
    NonNullable<core.output<P[K]>>
  > extends true
    ? K
    : never]: readonly NonNullable<core.output<P[K]>>[];
};

/** Keys that always resolve to a value (i.e. have a default). */
export type WiDefaults<P extends WiPropShape> = {
  readonly [K in keyof P as undefined extends core.output<P[K]>
    ? never
    : K]: core.output<P[K]>;
};

/** A JSON Schema node (kept structural so declaration emit never names zod internals). */
export interface WiJsonSchemaNode {
  [keyword: string]: unknown;
  description?: string;
  default?: unknown;
}

export interface WiJsonSchema extends WiJsonSchemaNode {
  $schema?: string;
  title?: string;
  type: 'object';
  properties: Record<string, WiJsonSchemaNode>;
  additionalProperties: false;
  required?: string[];
}

export interface WiPropInfo {
  key: string;
  attribute: string | false;
  reflect: boolean;
  kind: ReturnType<typeof propKind>;
  description?: string;
  default?: unknown;
  options?: string[];
  /** Short type expression, e.g. `"a" | "b"`. */
  type: string;
}

export interface WiSpec<
  P extends WiPropShape = WiPropShape,
  E extends WiEventShape = WiEventShape,
> {
  readonly tag: string;
  readonly description: string;
  readonly props: P;
  readonly events: E;
  readonly slots: Record<string, string>;
  readonly cssParts: Record<string, string>;
  readonly cssVars: Record<string, WiCssVar>;
  /** Prop keys in declaration order. */
  readonly keys: readonly (keyof P & string)[];
  /** Enum options per enum-like prop. */
  readonly enums: WiEnums<P>;
  /** Default value per prop that has one. */
  readonly defaults: WiDefaults<P>;
  /** Lit `static properties`. */
  readonly properties: PropertyDeclarations;
  /** Everything known about one prop (for docs/argTypes generators). */
  info(key: keyof P & string): WiPropInfo;
  /** Normalize and collect issues without logging. */
  resolve(input: unknown): { props: ResolvedOf<P>; issues: WiIssue[] };
  /** Normalize; logs issues unless `{ warn: false }`. */
  normalize(input: unknown, options?: WiNormalizeOptions): ResolvedOf<P>;
  /** JSON Schema (draft 2020-12) of the input props object. Memoized. */
  jsonSchema(): WiJsonSchema;
  /**
   * Props as a partial strict object WITHOUT defaults, for embedding in
   * another spec (e.g. `items: z.array(wiButtonSpec.embed())`). Defaults are
   * dropped on purpose so the host can merge `itemsProps` before resolving.
   */
  embed(): z.ZodMiniObject<WiEmbedShape<P>, core.$strict>;
}

type StripDefault<T> =
  T extends z.ZodMiniDefault<infer I>
    ? I
    : T extends z.ZodMiniOptional<infer I>
      ? I
      : T;

/** Shape of `spec.embed()`: every prop optional, defaults removed. */
export type WiEmbedShape<P extends WiPropShape> = {
  [K in keyof P]: z.ZodMiniOptional<
    StripDefault<P[K]> extends z.ZodMiniType
      ? StripDefault<P[K]>
      : z.ZodMiniType
  >;
};

/**
 * Constraint for "any spec". `any` is deliberate: WiSpec is invariant in its
 * props shape (key-remapped mapped types), so WiSpec<Concrete> is not
 * assignable to WiSpec<WiPropShape>.
 */
// biome-ignore lint/suspicious/noExplicitAny: see comment above
export type AnyWiSpec = WiSpec<any, any>;

type PropsOf<S extends AnyWiSpec> = S['props'];
type EventsOf<S extends AnyWiSpec> = S['events'];

/** What users/agents write: every prop optional. */
export type WiPropsInput<S extends AnyWiSpec> = {
  [K in keyof PropsOf<S>]?: core.input<PropsOf<S>[K]>;
};

/** What `normalize` returns and `this.props` holds. */
export type WiPropsResolved<S extends AnyWiSpec> = ResolvedOf<PropsOf<S>>;

/** Detail type of one declared event. */
export type WiEventDetail<
  S extends AnyWiSpec,
  K extends keyof EventsOf<S>,
> = core.output<EventsOf<S>[K]>;

// ─── defineWi ────────────────────────────────────────────────────────────────

function isRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function booleanConverter(fallback: boolean) {
  return {
    fromAttribute: (value: string | null) =>
      value === null ? fallback : value !== 'false',
    toAttribute: (value: unknown) =>
      value === true || value === 'true' || value === ''
        ? ''
        : fallback === true
          ? 'false'
          : null,
  };
}

export function defineWi<
  const P extends WiPropShape,
  const E extends WiEventShape = Record<never, AnySchema>,
>(tag: string, config: WiSpecConfig<P, E>): WiSpec<P, E> {
  const { props } = config;
  const keys = Object.keys(props) as (keyof P & string)[];
  const known = new Set<string>(keys);

  const enums: Record<string, readonly string[]> = {};
  const defaults: Record<string, unknown> = {};
  const properties: Record<string, PropertyDeclaration> = {};
  const infoBase: Record<string, Omit<WiPropInfo, 'type'>> = {};

  for (const key of keys) {
    const schema = props[key];
    const meta = wiPropMeta.get(schema) ?? {};
    const kind = propKind(schema);
    const options = enumOptions(schema);
    const fallback = absentValue(schema);
    if (options) enums[key] = options;
    if (fallback !== undefined) defaults[key] = fallback;

    const attribute =
      meta.attribute ?? (kind === 'object' ? false : kebabCase(key));
    const reflect =
      attribute !== false &&
      (meta.reflect ?? (kind === 'enum' || kind === 'boolean'));

    properties[key] = {
      attribute,
      reflect,
      ...(kind === 'boolean'
        ? { converter: booleanConverter(fallback === true) }
        : kind === 'number'
          ? { type: Number }
          : {}),
    };

    infoBase[key] = {
      key,
      attribute,
      reflect,
      kind,
      description: z.globalRegistry.get(schema)?.description,
      default: fallback,
      options,
    };
  }

  let embedCache: ReturnType<WiSpec<P, E>['embed']> | undefined;
  const embed = () => {
    if (embedCache) return embedCache;
    const shape: Record<string, z.ZodMiniType> = {};
    for (const key of keys) {
      const schema = props[key];
      const d = schema._zod.def as { type: string; innerType?: AnySchema };
      const inner =
        (d.type === 'default' || d.type === 'optional') && d.innerType
          ? d.innerType
          : schema;
      const optional = z.optional(inner as z.ZodMiniType);
      const description = z.globalRegistry.get(schema)?.description;
      if (description) optional.register(z.globalRegistry, { description });
      shape[key] = optional;
    }
    embedCache = z.strictObject(shape) as unknown as typeof embedCache;
    return embedCache as NonNullable<typeof embedCache>;
  };

  let schemaCache: WiJsonSchema | undefined;
  const jsonSchema = (): WiJsonSchema => {
    if (schemaCache) return schemaCache;
    const generated = z.toJSONSchema(
      z.strictObject(props as unknown as Record<string, z.ZodMiniType>),
      {
        target: 'draft-2020-12',
        io: 'input',
        unrepresentable: 'any',
      },
    ) as unknown as WiJsonSchema;
    const required = keys.filter((k) => wiPropMeta.get(props[k])?.required);
    const { $schema, ...rest } = generated;
    schemaCache = {
      $schema,
      title: tag,
      description: config.description,
      ...rest,
      type: 'object',
      additionalProperties: false,
      ...(required.length ? { required } : {}),
    } as WiJsonSchema;
    return schemaCache;
  };

  const expectedOf = (key: string) =>
    formatJsonSchemaType(jsonSchema().properties[key]);

  const resolve = (input: unknown) => {
    const issues: WiIssue[] = [];
    const report: WiIssueReport = (issue) =>
      issues.push({ component: tag, ...issue });
    const source = isRecord(input) ? input : {};

    if (input != null && !isRecord(input)) {
      report({
        prop: '',
        received: input,
        expected: 'object',
        hint: 'Props must be a plain object. Using all defaults.',
      });
    }

    const resolved: Record<string, unknown> = {};
    for (const key of keys) {
      const { value, issue } = resolveProp(key, props[key], source[key]);
      resolved[key] = value;
      if (issue) {
        const { hint, ...head } = issue;
        report({ ...head, expected: expectedOf(key), hint });
      }
    }
    for (const key of Object.keys(source)) {
      if (known.has(key)) continue;
      report({
        prop: key,
        received: source[key],
        expected: 'a known prop',
        hint: `Unknown prop for ${tag}; it was ignored. Known props: ${keys.join(', ')}.`,
      });
    }

    const props_ = config.derive
      ? config.derive(resolved as ResolvedOf<P>, report)
      : (resolved as ResolvedOf<P>);
    return { props: props_, issues };
  };

  return {
    tag,
    description: config.description,
    props,
    events: (config.events ?? {}) as E,
    slots: config.slots ?? {},
    cssParts: config.cssParts ?? {},
    cssVars: config.cssVars ?? {},
    keys,
    enums: enums as WiEnums<P>,
    defaults: defaults as WiDefaults<P>,
    properties,
    info: (key) => ({ ...infoBase[key], type: expectedOf(key) }),
    resolve,
    normalize(input, options = {}) {
      const result = resolve(input);
      if (options.warn !== false) warnIssues(result.issues);
      return result.props;
    },
    jsonSchema,
    embed,
  };
}
