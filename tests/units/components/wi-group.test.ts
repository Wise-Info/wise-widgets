import { describe, expect, test } from 'vitest';

import {
  normalizeWiGroupProps,
  WiGroupDefaults,
  WiGroupPropEnum,
  wiGroupSchema,
} from '#components';

describe('wi-group', () => {
  test('only supports numeric gap tokens', () => {
    expect(WiGroupPropEnum.gap).toEqual(['0', '1', '2', '3', '4']);
    expect(wiGroupSchema.properties.gap.enum).toEqual(['0', '1', '2', '3', '4']);
    expect(normalizeWiGroupProps({ gap: 'xs' }, { warn: false }).gap).toBe(
      WiGroupDefaults.gap,
    );
  });
});
