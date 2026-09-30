import { describe, expect, test } from 'vitest';

import { wiButtonSpec } from '#components';
import { argTypesFromSpec } from '#stories/utils';

describe('argTypesFromSpec', () => {
  test('derives prop controls, options, descriptions and defaults', () => {
    const argTypes = argTypesFromSpec(wiButtonSpec);
    expect(argTypes.size).toMatchObject({
      control: { type: 'select' },
      options: wiButtonSpec.enums.size,
      table: { category: 'Props', defaultValue: { summary: '"middle"' } },
    });
    expect(argTypes.usage?.description).toMatch(/Semantic intent/);
    expect(argTypes.disabled?.control).toEqual({ type: 'boolean' });
    expect(argTypes.icon?.control).toEqual({ type: 'text' });
    expect(argTypes['--button-color']?.control).toEqual({ type: 'color' });
    expect(argTypes['event:wi-button-click']?.table?.category).toBe('Events');
    expect(argTypes['slot:default']?.table?.category).toBe('Slots');
  });

  test('overrides merge per key', () => {
    const argTypes = argTypesFromSpec(wiButtonSpec, {
      label: { control: false },
    });
    expect(argTypes.label?.control).toBe(false);
    expect(argTypes.label?.table?.category).toBe('Props');
  });
});
