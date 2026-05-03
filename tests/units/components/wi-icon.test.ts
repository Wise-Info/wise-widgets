import { afterEach, describe, expect, test, vi } from 'vitest';

import {
  WiIconDefaults,
  normalizeWiIconProps,
  wiIconSchema,
  type WiIcon,
} from '#components';

import '../../../src/styles/index.scss';
import '../../../src/components/wi-icon/wi-icon';

async function renderIcon(
  attributes: Record<string, string | number | boolean> = {},
) {
  const icon = document.createElement('wi-icon') as WiIcon;

  for (const [name, value] of Object.entries(attributes)) {
    if (typeof value === 'boolean' || typeof value === 'number') {
      (icon as unknown as Record<string, boolean | number>)[name] = value;
    } else {
      icon.setAttribute(name, value);
    }
  }

  document.body.append(icon);
  await icon.updateComplete;
  return icon;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-icon', () => {
  test('renders a Google Material Symbols code point as a font icon', async () => {
    const icon = await renderIcon({ icon: 'e88a' });
    const span = icon.shadowRoot?.querySelector('span');

    expect(span).toBeTruthy();
    expect(span?.part.contains('icon')).toBe(true);
    expect(span?.classList.contains('wi-icon--font')).toBe(true);
    expect(span?.textContent).toBe(String.fromCodePoint(0xe88a));
    expect(span?.getAttribute('aria-hidden')).toBe('true');
  });

  test('adds title and semantic image attributes when decorative is false', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      label: 'Home',
      decorative: false,
    });
    const span = icon.shadowRoot?.querySelector('span');

    expect(span?.getAttribute('title')).toBe('Home');
    expect(span?.getAttribute('role')).toBe('img');
    expect(span?.getAttribute('aria-label')).toBe('Home');
    expect(span?.hasAttribute('aria-hidden')).toBe(false);
  });

  test('accepts decorative="false" as an HTML attribute', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      label: 'Home',
    });

    icon.setAttribute('decorative', 'false');
    await icon.updateComplete;

    expect(icon.decorative).toBe(false);
    expect(icon.shadowRoot?.querySelector('span')?.getAttribute('role')).toBe(
      'img',
    );
  });

  test('reflects tokenized size and weight attributes', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      size: 'large',
      weight: '700',
    });

    expect(icon.getAttribute('size')).toBe('large');
    expect(icon.getAttribute('weight')).toBe('700');
  });

  test('accepts common CSS font-weight text values', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      weight: 'semi-bold',
    });

    expect(icon.weight).toBe('semi-bold');
    expect(icon.getAttribute('weight')).toBe('semi-bold');
    expect(getComputedStyle(icon).getPropertyValue('--wi-icon-weight').trim()).toBe(
      '600',
    );

    icon.setAttribute('weight', 'hairline');
    await icon.updateComplete;

    expect(icon.weight).toBe('hairline');
    expect(getComputedStyle(icon).getPropertyValue('--wi-icon-weight').trim()).toBe(
      '100',
    );
  });

  test('accepts integer font-weight values in range', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      weight: 450,
    });

    expect(icon.weight).toBe(450);
    expect(icon.getAttribute('weight')).toBe('450');
    expect(icon.style.getPropertyValue('--wi-icon-weight')).toBe('450');
  });

  test('accepts integer pixel size values in range', async () => {
    const icon = await renderIcon({
      icon: 'e88a',
      size: 40,
    });

    expect(icon.size).toBe(40);
    expect(icon.getAttribute('size')).toBe('40');
    expect(icon.style.getPropertyValue('--wi-icon-size')).toBe('40px');
  });

  test('falls back to the default icon for invalid font code points', async () => {
    const icon = await renderIcon({ icon: 'home' });
    const span = icon.shadowRoot?.querySelector('span');

    expect(span?.textContent).toBe(
      String.fromCodePoint(Number.parseInt(WiIconDefaults.icon, 16)),
    );
  });

  test('loads the bundled Material Symbols font from global styles', async () => {
    await renderIcon({ icon: 'e88a' });
    await document.fonts.ready;
    const materialFonts = [...document.fonts].filter(
      (font) => font.family === 'Material Symbols Outlined',
    );

    expect(materialFonts.length).toBeGreaterThan(0);
    expect(materialFonts.some((font) => font.status === 'loaded')).toBe(true);
  });
});

describe('normalizeWiIconProps', () => {
  test('normalizes valid agent props', () => {
    expect(
      normalizeWiIconProps(
        {
          type: 'font',
          icon: 'e88a',
          label: 'Home',
          decorative: false,
          size: 32,
          weight: 'normal',
        },
        { warn: false },
      ),
    ).toEqual({
      type: 'font',
      icon: 'e88a',
      label: 'Home',
      decorative: false,
      size: 32,
      weight: 'normal',
    });
  });

  test('normalizes invalid agent props with deterministic fallbacks', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(
      normalizeWiIconProps({
        type: 'svg',
        icon: 'home',
        decorative: false,
        size: 129,
        weight: '900',
      }),
    ).toEqual({
      type: WiIconDefaults.type,
      icon: WiIconDefaults.icon,
      label: undefined,
      decorative: true,
      size: WiIconDefaults.size,
      weight: WiIconDefaults.weight,
    });
    expect(warn).toHaveBeenCalled();

    warn.mockRestore();
  });

  test('rejects relative CSS font-weight keywords', () => {
    expect(
      normalizeWiIconProps(
        {
          icon: 'e88a',
          weight: 'lighter',
        },
        { warn: false },
      ).weight,
    ).toBe(WiIconDefaults.weight);
  });
});

describe('wiIconSchema', () => {
  test('documents the font-only agent contract', () => {
    expect(wiIconSchema.properties.type.enum).toEqual(['font']);
    expect(wiIconSchema.properties.icon.pattern).toBe('^[0-9A-Fa-f]{4}$');
    expect(wiIconSchema.properties.size.anyOf[1]).toMatchObject({
      type: 'integer',
      minimum: 8,
      maximum: 128,
    });
    expect(wiIconSchema.properties.weight.anyOf[1]).toMatchObject({
      type: 'integer',
      minimum: 100,
      maximum: 700,
    });
    expect(wiIconSchema.additionalProperties).toBe(false);
  });
});
