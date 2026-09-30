import { afterEach, describe, expect, test } from 'vitest';

import {
  normalizeWiGroupProps,
  type WiGroup,
  WiGroupDefaults,
  WiGroupPropEnum,
  wiGroupSchema,
} from '#components';

import '#components/wi-group/wi-group.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-group', () => {
  test('only supports numeric gap tokens', () => {
    expect(WiGroupPropEnum.gap).toEqual(['0', '1', '2', '3', '4']);
    expect(wiGroupSchema.properties.gap.enum).toEqual([
      '0',
      '1',
      '2',
      '3',
      '4',
    ]);
    expect(normalizeWiGroupProps({ gap: 'xs' }, { warn: false }).gap).toBe(
      WiGroupDefaults.gap,
    );
  });

  test('gap="0" only zeroes the item gap, not the label-to-items gap (P1 #6)', async () => {
    const group = document.createElement('wi-group') as WiGroup;
    group.label = 'Choices';
    group.gap = '0';
    document.body.append(group);
    await group.updateComplete;

    const outer = group.shadowRoot?.querySelector('.wi-group') as HTMLElement;
    const inner = group.shadowRoot?.querySelector(
      '.wi-group__inner',
    ) as HTMLElement;

    expect(getComputedStyle(inner).gap).toBe('0px');
    expect(getComputedStyle(outer).gap).not.toBe('0px');
  });
});
