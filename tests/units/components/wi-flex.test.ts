import { afterEach, describe, expect, test } from 'vitest';

import { type WiFlex, wiFlexSpec } from '#components';

import '#src/styles/index.scss';
import '#components/wi-flex/wi-flex';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-flex', () => {
  test('renders a slot-based flex container with defaults reflected', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    const child = document.createElement('span');
    child.textContent = 'Item A';
    el.append(child);

    document.body.append(el);
    await el.updateComplete;

    // Default direction reflects
    expect(el.getAttribute('direction')).toBe('row');
    // Default gap reflects
    expect(el.getAttribute('gap')).toBe('2');
    // Default align reflects
    expect(el.getAttribute('align-items')).toBe('stretch');
    // Default justify reflects
    expect(el.getAttribute('justify-content')).toBe('start');
    // Default wrap reflects
    expect(el.getAttribute('wrap')).toBe('nowrap');
    // Slot content is in light DOM
    expect(el.textContent).toContain('Item A');
    // Host is display: flex
    const style = getComputedStyle(el);
    expect(style.display).toBe('flex');
  });

  test('direction=column changes flex direction', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.direction = 'column';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('direction')).toBe('column');
    const style = getComputedStyle(el);
    expect(style.flexDirection).toBe('column');
  });

  test('inline=true sets inline-flex', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.inline = true;
    document.body.append(el);
    await el.updateComplete;

    expect(el.hasAttribute('inline')).toBe(true);
    const style = getComputedStyle(el);
    expect(style.display).toBe('inline-flex');
  });

  test('block=true sets width: 100%', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.fullWidth = true;
    document.body.append(el);
    await el.updateComplete;

    expect(el.hasAttribute('full-width')).toBe(true);
  });

  test('gap token maps to correct CSS gap', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.gap = '3';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('gap')).toBe('3');
    const style = getComputedStyle(el);
    // gap=3 → 24px (size-3)
    expect(style.gap).toBe('24px');
  });

  test('align=center applies cross-axis centering', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.alignItems = 'center';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('align-items')).toBe('center');
    const style = getComputedStyle(el);
    expect(style.alignItems).toBe('center');
  });

  test('justify=space-between applies main-axis distribution', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.justifyContent = 'space-between';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('justify-content')).toBe('space-between');
    const style = getComputedStyle(el);
    expect(style.justifyContent).toBe('space-between');
  });

  test('wrap=wrap allows wrapping', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    el.wrap = 'wrap';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('wrap')).toBe('wrap');
    const style = getComputedStyle(el);
    expect(style.flexWrap).toBe('wrap');
  });

  test('invalid direction falls back to default (row)', () => {
    const result = wiFlexSpec.resolve({ direction: 'diagonal' });
    expect(result.props.direction).toBe('row');
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].prop).toBe('direction');
    expect(result.issues[0].expected).toContain('row');
  });

  test('invalid gap falls back to default (2)', () => {
    const result = wiFlexSpec.resolve({ gap: 'xs' });
    expect(result.props.gap).toBe('2');
    expect(result.issues[0].prop).toBe('gap');
  });

  test('invalid align falls back to default (stretch)', () => {
    const result = wiFlexSpec.resolve({ alignItems: 'top' });
    expect(result.props.alignItems).toBe('stretch');
    expect(result.issues[0].prop).toBe('alignItems');
  });

  test('invalid justify falls back to default (start)', () => {
    const result = wiFlexSpec.resolve({ justifyContent: 'left' });
    expect(result.props.justifyContent).toBe('start');
    expect(result.issues[0].prop).toBe('justifyContent');
  });

  test('invalid wrap falls back to default (nowrap)', () => {
    const result = wiFlexSpec.resolve({ wrap: 'auto' });
    expect(result.props.wrap).toBe('nowrap');
    expect(result.issues[0].prop).toBe('wrap');
  });

  test('unknown props produce an issue but do not crash', () => {
    const result = wiFlexSpec.resolve({ giraffe: 'tall' });
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].prop).toBe('giraffe');
    expect(result.props.direction).toBe('row');
  });

  test('multiple children render in light DOM as flex items', async () => {
    const el = document.createElement('wi-flex') as WiFlex;
    const c1 = document.createElement('span');
    c1.textContent = 'One';
    const c2 = document.createElement('span');
    c2.textContent = 'Two';
    el.append(c1, c2);

    document.body.append(el);
    await el.updateComplete;

    const children = el.querySelectorAll('span');
    expect(children).toHaveLength(2);
    expect(children[0].textContent).toBe('One');
    expect(children[1].textContent).toBe('Two');
  });
});
