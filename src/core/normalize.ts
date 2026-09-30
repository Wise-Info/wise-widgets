import { safeParse } from 'zod/mini';
import type { AnySchema } from './introspect';
import { enumOptions } from './introspect';

/** One structured, agent-readable problem found while normalizing props. */
export interface WiIssue {
  /** Custom element tag, e.g. `wi-button`. */
  component: string;
  /** Top-level prop name (`''` when the whole input is not an object). */
  prop: string;
  /** Full path when the problem is nested, e.g. `['icon', 'size']`. */
  path?: (string | number)[];
  /** The value that was rejected. */
  received: unknown;
  /** Short type expression of what would have been accepted. */
  expected: string;
  /** What happened and how to fix it. */
  hint: string;
}

export type WiIssueReport = (issue: Omit<WiIssue, 'component'>) => void;

export interface WiNormalizeOptions {
  /** Log issues with console.warn. Default: true. */
  warn?: boolean;
}

export function formatIssue(issue: WiIssue): string {
  const where = issue.path?.length ? issue.path.join('.') : issue.prop;
  return `[${issue.component}] Invalid prop "${where}": received ${preview(
    issue.received,
  )}, expected ${issue.expected}. ${issue.hint}`;
}

export function warnIssues(issues: readonly WiIssue[]) {
  for (const issue of issues) console.warn(formatIssue(issue));
}

function preview(value: unknown): string {
  try {
    const text = JSON.stringify(value);
    if (text === undefined) return String(value);
    return text.length > 80 ? `${text.slice(0, 77)}...` : text;
  } catch {
    return String(value);
  }
}

/** Candidate coercions tried only after the raw value failed to parse. */
function coercions(raw: unknown): unknown[] {
  if (typeof raw !== 'string') return [];
  const out: unknown[] = [];
  const trimmed = raw.trim();
  // HTML boolean attribute conventions.
  if (trimmed === '' || trimmed === 'true') out.push(true);
  if (trimmed === 'false') out.push(false);
  if (trimmed !== '' && Number.isFinite(Number(trimmed)))
    out.push(Number(trimmed));
  return out;
}

/** Value the schema produces for "absent": its default, or undefined. */
export function absentValue(schema: AnySchema): unknown {
  const result = safeParse(schema, undefined);
  return result.success ? result.data : undefined;
}

function suggest(schema: AnySchema, raw: unknown): string {
  const options = enumOptions(schema);
  if (!options || typeof raw !== 'string') return '';
  const needle = raw.trim().toLowerCase();
  const match =
    options.find((o) => o.toLowerCase() === needle) ??
    options.find(
      (o) => needle && (o.startsWith(needle) || needle.startsWith(o)),
    );
  return match ? `Did you mean "${match}"? ` : '';
}

export interface PropResult {
  value: unknown;
  issue?: Omit<WiIssue, 'component' | 'expected'>;
}

/**
 * Fail-closed resolution of a single prop:
 * 1. undefined/null  -> default (or undefined), no issue
 * 2. parse raw       -> ok
 * 3. parse coerced   -> ok ('true'/'false'/'' -> boolean, numeric string -> number)
 * 4. blank string    -> treated as absent, no issue
 * 5. otherwise       -> default (or undefined) + issue
 */
export function resolveProp(
  key: string,
  schema: AnySchema,
  raw: unknown,
): PropResult {
  if (raw === undefined || raw === null) return { value: absentValue(schema) };

  const first = safeParse(schema, raw);
  if (first.success) return { value: first.data };
  for (const candidate of coercions(raw)) {
    const next = safeParse(schema, candidate);
    if (next.success) return { value: next.data };
  }

  const fallback = absentValue(schema);
  if (typeof raw === 'string' && raw.trim() === '') return { value: fallback };

  const nested = deepestPath(first.error.issues);
  const using =
    fallback === undefined
      ? 'The prop was ignored (left unset).'
      : `Using default ${JSON.stringify(fallback)}.`;
  const at = nested.length
    ? `Invalid value at ${[key, ...nested].join('.')}. `
    : '';
  return {
    value: fallback,
    issue: {
      prop: key,
      ...(nested.length ? { path: [key, ...nested] } : {}),
      received: raw,
      hint: `${at}${suggest(schema, raw)}${using}`,
    },
  };
}

type IssueLike = { path?: PropertyKey[]; errors?: IssueLike[][] };

/** Longest nested path among issues (descends into union branch errors). */
function deepestPath(issues: readonly IssueLike[]): (string | number)[] {
  let best: (string | number)[] = [];
  for (const issue of issues) {
    const own = (issue.path ?? []).filter(
      (p): p is string | number => typeof p !== 'symbol',
    );
    const candidates = [own];
    for (const branch of issue.errors ?? []) {
      candidates.push([...own, ...deepestPath(branch)]);
    }
    for (const c of candidates) if (c.length > best.length) best = c;
  }
  return best;
}
