import { afterEach, describe, expect, test } from 'vitest';

import {
  WI_DIVIDER_LINE_STYLES,
  WI_DIVIDER_SPACINGS,
  type WiDivider,
  wiDividerSpec,
} from '#components';

import '#src/styles/index.scss';
import '#components/wi-divider/wi-divider';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-divider', () => {
  test('renders with defaults: horizontal role=separator with aria-orientation', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    document.body.append(el);
    await el.updateComplete;

    const root = el.shadowRoot?.querySelector('[role="separator"]');
    expect(root).toBeTruthy();
    expect(root?.getAttribute('aria-orientation')).toBe('horizontal');
  });

  test('vertical direction sets aria-orientation=vertical', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.direction = 'vertical';
    document.body.append(el);
    await el.updateComplete;

    const root = el.shadowRoot?.querySelector('[role="separator"]');
    expect(root?.getAttribute('aria-orientation')).toBe('vertical');
  });

  test('renders label when provided', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.label = 'Section';
    document.body.append(el);
    await el.updateComplete;

    const label = el.shadowRoot?.querySelector('.wi-divider__label');
    expect(label?.textContent).toBe('Section');
  });

  test('label is absent when label is empty', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.label = '';
    document.body.append(el);
    await el.updateComplete;

    const label = el.shadowRoot?.querySelector('.wi-divider__label');
    expect(label).toBeNull();
  });

  test('applies line style via reflected attribute', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.lineStyle = 'dashed';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('line-style')).toBe('dashed');
    const root = el.shadowRoot?.querySelector('.wi-divider') as HTMLElement;
    expect(root).toBeTruthy();
  });

  test('uses theme border widths for both orientations', async () => {
    const el = document.createElement('wi-divider');
    el.thickness = 'heavy';
    el.style.setProperty('--border-width-heavy', '5px');
    document.body.append(el);
    await el.updateComplete;
    const line = el.shadowRoot!.querySelector<HTMLElement>('.wi-divider__line')!;
    expect(getComputedStyle(line).borderTopWidth).toBe('5px');
    el.direction = 'vertical';
    await el.updateComplete;
    expect(getComputedStyle(line).borderLeftWidth).toBe('5px');
  });

  test('normal and muted use their respective inherited border colors', async () => {
    const el = document.createElement('wi-divider');
    el.style.setProperty('--color-border', 'rgb(1, 2, 3)');
    el.style.setProperty('--color-border-muted', 'rgb(4, 5, 6)');
    document.body.append(el);
    await el.updateComplete;
    const line = el.shadowRoot!.querySelector<HTMLElement>('.wi-divider__line')!;
    expect(getComputedStyle(line).borderTopColor).toBe('rgb(1, 2, 3)');
    el.usage = 'muted';
    await el.updateComplete;
    expect(getComputedStyle(line).borderTopColor).toBe('rgb(4, 5, 6)');
  });

  test('applies spacing via reflected attribute', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.spacing = '3';
    document.body.append(el);
    await el.updateComplete;

    expect(el.getAttribute('spacing')).toBe('3');
  });

  test('invalid direction falls back to default (horizontal)', () => {
    const result = wiDividerSpec.resolve({ direction: 'diagonal' });
    expect(result.props.direction).toBe('horizontal');
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].prop).toBe('direction');
    expect(result.issues[0].expected).toContain('horizontal');
  });

  test('invalid direction still renders a visible horizontal line', async () => {
    const el = document.createElement('wi-divider');
    el.setAttribute('direction', 'diagonal');
    document.body.append(el);
    await el.updateComplete;

    const line = el.shadowRoot?.querySelector<HTMLElement>('.wi-divider__line');
    expect(line).toBeTruthy();
    expect(getComputedStyle(line!).borderTopStyle).toBe('solid');
  });

  test('invalid spacing falls back to default', () => {
    const result = wiDividerSpec.resolve({ spacing: 'xs' });
    expect(result.props.spacing).toBe('2');
    expect(result.issues[0].prop).toBe('spacing');
  });

  test('invalid lineStyle falls back to default (solid)', () => {
    const result = wiDividerSpec.resolve({ lineStyle: 'groove' });
    expect(result.props.lineStyle).toBe('solid');
    expect(result.issues[0].prop).toBe('lineStyle');
  });

  test('unknown props produce an issue but do not crash', () => {
    const result = wiDividerSpec.resolve({ frog: 'yes' });
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0].prop).toBe('frog');
    // Known props get their defaults despite the noise
    expect(result.props.direction).toBe('horizontal');
  });

  test('spacing enum contains all expected tokens', () => {
    expect(WI_DIVIDER_SPACINGS).toEqual(['0', '1', '2', '3', '4']);
  });

  test('lineStyle enum has three values', () => {
    expect(WI_DIVIDER_LINE_STYLES).toEqual(['solid', 'dashed', 'dotted']);
  });

  test('label position classes are applied correctly', async () => {
    const el = document.createElement('wi-divider') as WiDivider;
    el.label = 'Test';
    el.labelPosition = 'start';
    document.body.append(el);
    await el.updateComplete;

    const root = el.shadowRoot?.querySelector('.wi-divider--label-start');
    expect(root).toBeTruthy();
  });
});
