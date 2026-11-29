import { afterEach, assert, describe, expect, test } from 'vitest';

import '#components/wi-key-value/wi-key-value';

afterEach(() => {
  document.body.replaceChildren();
});

async function mount(markup: string) {
  document.body.innerHTML = markup;
  const element = document.body.querySelector('wi-key-value');
  assert(element);
  await element.updateComplete;
  return element;
}

describe('wi-key-value', () => {
  test('renders a native description pair and preserves attribute strings', async () => {
    const element = await mount(
      '<wi-key-value label="Reference" value="007"></wi-key-value>',
    );
    const pair = element.shadowRoot?.querySelector('dl');
    expect(pair?.querySelector('dt')?.textContent).toBe('Reference');
    expect(pair?.querySelector('dd')?.textContent).toBe('007');
    expect(element.tabIndex).toBe(-1);
  });

  test('preserves a numeric property and handles missing, empty and null values', async () => {
    const element = await mount('<wi-key-value label="Items"></wi-key-value>');
    const value = () => element.shadowRoot?.querySelector('dd')?.textContent;

    expect(value()).toBe('—');
    element.value = 0;
    await element.updateComplete;
    expect(value()).toBe('0');
    expect(element.value).toBe(0);

    element.value = '';
    await element.updateComplete;
    expect(value()).toBe('—');

    element.value = 'Ready';
    await element.updateComplete;
    expect(value()).toBe('Ready');

    element.value = null;
    await element.updateComplete;
    expect(value()).toBe('—');

    element.setAttribute('value', '007');
    await element.updateComplete;
    expect(value()).toBe('007');
    element.removeAttribute('value');
    await element.updateComplete;
    expect(value()).toBe('—');
  });

  test('projects a rich value, restores the fallback on removal, and ignores whitespace', async () => {
    const element = await mount(
      '<wi-key-value label="Details" value="Pending">  \n  </wi-key-value>',
    );
    const value = () => element.shadowRoot?.querySelector('dd')?.textContent;
    const slot = element.shadowRoot?.querySelector('slot');
    expect(value()).toBe('Pending');
    expect(slot?.hidden).toBe(true);

    const link = document.createElement('a');
    link.href = '#details';
    link.textContent = 'Read details';
    element.append(link);
    await expect.poll(() => value()).toBe('');
    expect(slot?.assignedElements()).toEqual([link]);
    link.focus();
    expect(document.activeElement).toBe(link);

    link.slot = 'other';
    await expect.poll(value).toBe('Pending');
    link.removeAttribute('slot');
    await expect.poll(value).toBe('');

    link.remove();
    await expect.poll(value).toBe('Pending');
    const text = element.firstChild;
    assert(text);
    text.nodeValue = 'Complete';
    await expect.poll(() => slot?.hidden).toBe(false);
    expect(value()).toBe('');

    text.nodeValue = '   ';
    await expect.poll(value).toBe('Pending');
  });

  test('changes layout without changing the source order and wraps long values', async () => {
    const element = await mount(
      '<wi-key-value style="width: 120px" label="Reference" value="abcdefghijklmnopqrstuvwxyz0123456789"></wi-key-value>',
    );
    const pair = element.shadowRoot?.querySelector('dl');
    assert(pair);
    expect(getComputedStyle(pair).flexDirection).toBe('column');
    element.direction = 'horizontal';
    await element.updateComplete;
    expect(getComputedStyle(pair).flexDirection).toBe('row');
    expect(Array.from(pair.children).map((child) => child.localName)).toEqual([
      'dt',
      'dd',
    ]);
    expect(pair.scrollWidth).toBeLessThanOrEqual(pair.clientWidth);
  });

  test('keeps a short horizontal label on one line while a long value wraps', async () => {
    const element = await mount(
      '<wi-key-value dir="rtl" direction="horizontal" style="width: 160px; font: 16px/20px sans-serif" label="Status" value="abcdefghijklmnopqrstuvwxyz0123456789"></wi-key-value>',
    );
    const pair = element.shadowRoot?.querySelector('dl');
    const label = pair?.querySelector('dt');
    const value = pair?.querySelector('dd');
    assert(label);
    assert(value);

    const labelBounds = label.getBoundingClientRect();
    const valueBounds = value.getBoundingClientRect();
    expect(labelBounds.height).toBe(20);
    expect(valueBounds.height).toBeGreaterThan(20);
    expect(labelBounds.left).toBeGreaterThan(valueBounds.right);
  });
});
