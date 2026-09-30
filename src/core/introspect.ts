import type * as core from 'zod/v4/core';

/**
 * Small, dependency-free helpers that read zod v4 schema internals
 * (`_zod.def`). Works for both `zod` and `zod/mini` schemas because both are
 * built on `zod/v4/core`.
 */

export type AnySchema = core.$ZodType;

type Def = {
  type: string;
  innerType?: AnySchema;
  in?: AnySchema;
  options?: AnySchema[];
  entries?: Record<string, string | number>;
  values?: unknown[];
};

const def = (schema: AnySchema) => schema._zod.def as unknown as Def;

const WRAPPERS = new Set([
  'optional',
  'nonoptional',
  'default',
  'prefault',
  'nullable',
  'readonly',
  'catch',
]);

/** Strip optional/default/nullable/... wrappers (and pipes) to reach the value schema. */
export function unwrap(schema: AnySchema): AnySchema {
  let current = schema;
  for (let i = 0; i < 16; i++) {
    const d = def(current);
    if (WRAPPERS.has(d.type) && d.innerType) current = d.innerType;
    else if (d.type === 'pipe' && d.in) current = d.in;
    else break;
  }
  return current;
}

const OBJECTISH = new Set(['object', 'array', 'record', 'tuple', 'map', 'set']);

export type PropKind =
  | 'enum'
  | 'boolean'
  | 'number'
  | 'string'
  | 'object'
  | 'union'
  | 'other';

/**
 * Coarse kind used for Lit attribute/reflect defaults and Storybook controls.
 * - enum: z.enum, string literals, or unions made only of those
 * - object: object/array/record/... or a union containing one
 */
export function propKind(schema: AnySchema): PropKind {
  const d = def(unwrap(schema));
  switch (d.type) {
    case 'enum':
      return 'enum';
    case 'literal':
      return d.values?.every((v) => typeof v === 'string') ? 'enum' : 'other';
    case 'boolean':
      return 'boolean';
    case 'number':
    case 'int':
      return 'number';
    case 'string':
      return 'string';
    case 'union': {
      const kinds = (d.options ?? []).map(propKind);
      if (kinds.includes('object')) return 'object';
      if (kinds.every((k) => k === 'enum')) return 'enum';
      return 'union';
    }
    default:
      return OBJECTISH.has(d.type) ? 'object' : 'other';
  }
}

/** String options of an enum-like schema (also collected from union members). */
export function enumOptions(schema: AnySchema): string[] | undefined {
  const d = def(unwrap(schema));
  if (d.type === 'enum') {
    return Object.values(d.entries ?? {}).filter(
      (v): v is string => typeof v === 'string',
    );
  }
  if (d.type === 'literal') {
    const values = (d.values ?? []).filter(
      (v): v is string => typeof v === 'string',
    );
    return values.length ? values : undefined;
  }
  if (d.type === 'union') {
    const all = (d.options ?? []).flatMap((o) => enumOptions(o) ?? []);
    return all.length ? [...new Set(all)] : undefined;
  }
  return undefined;
}

export function kebabCase(key: string): string {
  return key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

type Js = Record<string, unknown>;

/**
 * Render a (sub) JSON Schema as a short, human/agent readable type expression.
 * e.g. `"a" | "b"`, `integer 8..128`, `string | object { icon, size }`.
 */
export function formatJsonSchemaType(js: unknown): string {
  if (!js || typeof js !== 'object') return 'any';
  const s = js as Js;
  if (Array.isArray(s.enum)) {
    return s.enum.map((v) => JSON.stringify(v)).join(' | ');
  }
  if ('const' in s) return JSON.stringify(s.const);
  const variants = (s.anyOf ?? s.oneOf) as unknown[] | undefined;
  if (Array.isArray(variants)) {
    return variants.map(formatJsonSchemaType).join(' | ');
  }
  const type = s.type;
  if (Array.isArray(type)) return type.join(' | ');
  switch (type) {
    case 'object': {
      const keys = Object.keys((s.properties as Js | undefined) ?? {});
      return keys.length ? `object { ${keys.join(', ')} }` : 'object';
    }
    case 'array':
      return `array of ${formatJsonSchemaType(s.items)}`;
    case 'integer':
    case 'number': {
      const bound = (v: unknown) =>
        typeof v === 'number' && Math.abs(v) < Number.MAX_SAFE_INTEGER
          ? v
          : undefined;
      const min = bound(s.minimum ?? s.exclusiveMinimum);
      const max = bound(s.maximum ?? s.exclusiveMaximum);
      if (min !== undefined && max !== undefined)
        return `${type} ${min}..${max}`;
      if (min !== undefined) return `${type} >= ${min}`;
      if (max !== undefined) return `${type} <= ${max}`;
      return String(type);
    }
    case 'string': {
      if (typeof s.pattern === 'string')
        return `string matching /${s.pattern}/`;
      if (typeof s.minLength === 'number' && s.minLength > 0) {
        return 'non-empty string';
      }
      return 'string';
    }
    default:
      return typeof type === 'string' ? type : 'any';
  }
}
