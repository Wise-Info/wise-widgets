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
