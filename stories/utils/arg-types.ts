import type { ArgTypes } from '@storybook/web-components';

import { type AnyWiSpec, formatJsonSchemaType, z } from '#core';

const INLINE_RADIO_MAX = 6;

/**
 * Storybook argTypes derived from a component spec:
 * - Props (controls, options, descriptions, defaults, type summary)
 * - CSS Variables (controls; `<color>` syntax gets a color picker)
 * - Events / Slots / CSS Shadow Parts (docs only, no controls)
 *
 * `overrides` are shallow-merged per key, e.g. `{ icon: { control: 'text' } }`.
 */
export function argTypesFromSpec(
  spec: AnyWiSpec,
  overrides: Partial<ArgTypes> = {},
): Partial<ArgTypes> {
  const argTypes: Partial<ArgTypes> = {};

  for (const key of spec.keys) {
    const info = spec.info(key);
    const options = info.options;
    let control: Record<string, unknown> | false;
    if (options && (info.kind === 'enum' || info.kind === 'union')) {
      control = {
        type: options.length <= INLINE_RADIO_MAX ? 'inline-radio' : 'select',
      };
    } else if (info.kind === 'boolean') {
      control = { type: 'boolean' };
    } else if (info.kind === 'number') {
      control = { type: 'number' };
    } else if (info.kind === 'object') {
      // Object-ish props that still accept an attribute (e.g. `icon`) are usually set as strings.
      control = { type: info.attribute === false ? 'object' : 'text' };
    } else {
      control = { type: 'text' };
    }

    argTypes[key] = {
      control,
      ...(options ? { options } : {}),
      description: info.description,
      table: {
        category: 'Props',
        type: { summary: info.type },
        ...(info.default !== undefined
          ? { defaultValue: { summary: JSON.stringify(info.default) } }
          : {}),
      },
    };
  }

  for (const [name, cssVar] of Object.entries(spec.cssVars)) {
    argTypes[name] = {
      control: { type: cssVar.syntax === '<color>' ? 'color' : 'text' },
      description: cssVar.description,
      table: {
        category: 'CSS Variables',
        ...(cssVar.syntax ? { type: { summary: cssVar.syntax } } : {}),
        ...(cssVar.default
          ? { defaultValue: { summary: cssVar.default } }
          : {}),
      },
    };
  }

  for (const [name, schema] of Object.entries(spec.events)) {
    argTypes[`event:${name}`] = {
      name,
      control: false,
      table: {
        category: 'Events',
        type: {
          summary: `CustomEvent<${formatJsonSchemaType(
            z.toJSONSchema(schema as z.ZodMiniType, { unrepresentable: 'any' }),
          )}>`,
        },
      },
    };
  }

  const docsOnly = (
    category: string,
    prefix: string,
    entries: Record<string, string>,
  ) => {
    for (const [name, description] of Object.entries(entries)) {
      argTypes[`${prefix}:${name}`] = {
        name,
        description,
        control: false,
        table: { category },
      };
    }
  };
  docsOnly('Slots', 'slot', spec.slots);
  docsOnly('CSS Shadow Parts', 'part', spec.cssParts);

  for (const [key, override] of Object.entries(overrides)) {
    argTypes[key] = { ...argTypes[key], ...override } as ArgTypes[string];
  }
  return argTypes;
}
