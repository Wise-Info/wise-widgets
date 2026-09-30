import { afterEach, describe, expect, test, vi } from 'vitest';

import {
  normalizeWiButtonGroupProps,
  normalizeWiButtonProps,
  type WiButton,
  WiButtonDefaults,
  type WiButtonGroup,
  WiButtonGroupDefaults,
  wiButtonGroupSchema,
  wiButtonSchema,
} from '#components';

import '#src/styles/index.scss';
import '#components/wi-button/wi-button.ts';
import '#components/wi-button-group/wi-button-group.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-button', () => {
  test('renders a native button and emits structured click detail', async () => {
    const button = document.createElement('wi-button') as WiButton;
    button.label = 'Save';
    button.value = 'save';

    const click = vi.fn();
    button.addEventListener('wi-button-click', click);
    document.body.append(button);
    await button.updateComplete;

    button.shadowRoot?.querySelector('button')?.click();

    expect(button.shadowRoot?.querySelector('button')?.textContent).toContain(
      'Save',
    );
    expect(click).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { label: 'Save', value: 'save', href: undefined },
      }),
    );
  });

  test('renders an anchor when href is provided', async () => {
    const button = document.createElement('wi-button') as WiButton;
    button.label = 'Docs';
    button.href = '/docs';
    document.body.append(button);
    await button.updateComplete;

    expect(button.shadowRoot?.querySelector('a')?.getAttribute('href')).toBe(
      '/docs',
    );
  });

  test('uses the shared size custom property mapping', async () => {
    const button = document.createElement('wi-button') as WiButton;
    button.label = 'Large';
    button.size = 'large';

    document.body.append(button);
    await button.updateComplete;

    const hostSize = getComputedStyle(button).getPropertyValue('--size').trim();
    const innerHeight = getComputedStyle(
      button.shadowRoot?.querySelector('button') as HTMLButtonElement,
    ).height;

    expect(hostSize).toBe('40px');
    expect(innerHeight).toBe('40px');
  });

  test('applies disabled state styling without crossing out the label', async () => {
    const button = document.createElement('wi-button') as WiButton;
    button.label = 'Disabled';
    button.type = 'minor';
    button.state = 'disabled';

    document.body.append(button);
    await button.updateComplete;

    const native = button.shadowRoot?.querySelector(
      'button',
    ) as HTMLButtonElement;
    const label = button.shadowRoot?.querySelector(
      '.wi-button__label',
    ) as HTMLElement;

    expect(native.disabled).toBe(true);
    expect(
      getComputedStyle(button).getPropertyValue('--button-color').trim(),
    ).toBe(
      getComputedStyle(button).getPropertyValue('--color-disabled').trim(),
    );
    expect(getComputedStyle(label).textDecorationLine).toBe('none');
  });

  test('accepts icon as an HTML attribute for direct markup usage', async () => {
    const button = document.createElement('wi-button') as WiButton;
    button.setAttribute('icon', 'f337');
    button.textContent = 'Icon Start';

    document.body.append(button);
    await button.updateComplete;

    const icon = button.shadowRoot?.querySelector('wi-icon');

    expect(icon).toBeTruthy();
    expect(icon?.icon).toBe('f337');
  });
});

describe('normalizeWiButtonProps', () => {
  test('normalizes invalid input with deterministic defaults', () => {
    expect(
      normalizeWiButtonProps(
        {
          element: 'div',
          type: 'primary',
          shape: 'pill',
          size: 'huge',
          state: 'busy',
          usage: 'bad',
          iconOnly: 'true',
        },
        { warn: false },
      ),
    ).toMatchObject({
      element: WiButtonDefaults.element,
      type: WiButtonDefaults.type,
      shape: WiButtonDefaults.shape,
      size: WiButtonDefaults.size,
      state: WiButtonDefaults.state,
      usage: WiButtonDefaults.usage,
      iconOnly: true,
    });
  });
});

describe('wi-button-group', () => {
  test('renders items with shared item props and group disabled cascade', async () => {
    const group = document.createElement('wi-button-group') as WiButtonGroup;
    group.itemsProps = { type: 'minor', size: 'small' };
    group.items = [{ label: 'One' }, { label: 'Two', type: 'major' }];
    group.disabled = true;
    document.body.append(group);
    await group.updateComplete;

    const buttons = group.shadowRoot?.querySelectorAll('wi-button');

    expect(buttons?.length).toBe(2);
    expect(buttons?.[0]?.type).toBe('minor');
    expect(buttons?.[0]?.size).toBe('small');
    expect(buttons?.[0]?.disabled).toBe(true);
    expect(buttons?.[1]?.type).toBe('major');
  });

  test('normalizes group items and schema documents items', () => {
    const props = normalizeWiButtonGroupProps(
      {
        gap: 'no',
        itemsProps: { type: 'minor' },
        items: [{ label: 'A' }, null],
        whole: 'true',
      },
      { warn: false },
    );

    expect(props.items).toHaveLength(1);
    expect(props.gap).toBe(WiButtonGroupDefaults.gap);
    expect(wiButtonSchema.additionalProperties).toBe(false);
    expect(wiButtonGroupSchema.properties.items.type).toBe('array');
  });
});

describe('wi-button href safety', () => {
  test.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    ' java\tscript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
  ])('rejects %j and does not render it', async (href) => {
    const { wiButtonSpec } = await import('#components/wi-button/spec.ts');
    const { props, issues } = wiButtonSpec.resolve({ href });
    expect(props.href).toBeUndefined();
    expect(issues.map((i) => i.prop)).toContain('href');

    const el = document.createElement('wi-button');
    el.setAttribute('href', href);
    el.label = 'x';
    document.body.append(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('a')?.getAttribute('href') ?? null).toBeNull();
    el.remove();
  });

  test.each(['/docs', 'https://example.com', 'mailto:a@b.c', 'tel:+1', '#top'])(
    'accepts %j',
    async (href) => {
      const { wiButtonSpec } = await import('#components/wi-button/spec.ts');
      expect(wiButtonSpec.resolve({ href }).props.href).toBe(href);
    },
  );
});
