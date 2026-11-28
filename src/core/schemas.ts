import * as z from 'zod/mini';

import {
  WI_ICON_MAX_SIZE,
  WI_ICON_MAX_WEIGHT,
  WI_ICON_MIN_SIZE,
  WI_ICON_MIN_WEIGHT,
  WiIconPropEnum,
} from '../components/wi-icon/types';

/**
 * Trimmed, non-empty string schema. Shared by any prop that should reject
 * blank/whitespace-only strings (component `value`/`name`/`icon` props, ...).
 */
export const nonEmptyString = () => z.string().check(z.trim(), z.minLength(1));

const SAFE_URL_SCHEMES = ['http:', 'https:', 'mailto:', 'tel:'];

/** True for relative URLs and absolute URLs with an allowed scheme. */
export function isSafeUrl(value: string): boolean {
  // Strip whitespace/control chars browsers ignore inside a scheme ("java\tscript:").
  const compact = value.replace(/[\u0000-\u0020\u007f]/g, '');
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(compact)?.[1];
  return !scheme || SAFE_URL_SCHEMES.includes(`${scheme.toLowerCase()}:`);
}

/**
 * URL schema for link props (href, src). Accepts relative URLs and
 * http(s)/mailto/tel; rejects javascript:, data:, vbscript: and other schemes.
 */
export const safeUrl = () =>
  nonEmptyString().check(
    z.refine(isSafeUrl, {
      message: 'URL scheme must be http, https, mailto or tel (or a relative URL)',
    }),
  );

// TODO(S4): replace with the wi-icon spec's props once wi-icon is migrated to defineWi.
/**
 * Partial wi-icon props, for embedding an icon prop inside another
 * component's spec (e.g. wi-checkbox/wi-switch/wi-button's `icon`).
 */
export const iconPropsSchema = z.partial(
  z.strictObject({
    type: z.enum(WiIconPropEnum.type),
    icon: z.string(),
    label: z.string(),
    decorative: z.boolean(),
    size: z.union([
      z.enum(WiIconPropEnum.size),
      z
        .number()
        .check(
          z.int(),
          z.minimum(WI_ICON_MIN_SIZE),
          z.maximum(WI_ICON_MAX_SIZE),
        ),
    ]),
    weight: z.union([
      z.enum(WiIconPropEnum.weight),
      z
        .number()
        .check(
          z.int(),
          z.minimum(WI_ICON_MIN_WEIGHT),
          z.maximum(WI_ICON_MAX_WEIGHT),
        ),
    ]),
  }),
);
