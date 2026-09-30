import { afterEach, describe, expect, test, vi } from 'vitest';

import { type WiInput, wiInputSpec } from '#components';

import '#src/styles/index.scss';
import '#components/wi-input/wi-input.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-input', () => {
  test('renders with defaults', async () => {
    const input = document.createElement('wi-input') as WiInput;
    document.body.append(input);
    await input.updateComplete;

    const native = input.shadowRoot?.querySelector('input');
    expect(native).not.toBeNull();
    expect(native?.type).toBe('text');
    expect(native?.value).toBe('');
    expect(native?.disabled).toBe(false);
    expect(native?.readOnly).toBe(false);
    expect(input.getAttribute('shape')).toBe('rounded');
    expect(input.getAttribute('size')).toBe('middle');
    expect(input.getAttribute('usage')).toBe('normal');
  });

  test('emits wi-value-change on input and wi-change on native change', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.name = 'email';
    document.body.append(input);
    await input.updateComplete;

    const valueChange = vi.fn();
    const change = vi.fn();
    input.addEventListener('wi-value-change', valueChange);
    input.addEventListener('wi-change', change);

    const native = input.shadowRoot?.querySelector('input') as HTMLInputElement;
    native.value = 'a@b.com';
    native.dispatchEvent(new Event('input', { bubbles: true }));

    expect(valueChange).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'email', value: 'a@b.com' },
      }),
    );
    expect(input.value).toBe('a@b.com');

    native.dispatchEvent(new Event('change', { bubbles: true }));
    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'email', value: 'a@b.com' },
      }),
    );
  });

  test('renders a real clear button that resets the value to an empty string', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.clearable = true;
    input.value = 'hello';
    document.body.append(input);
    await input.updateComplete;

    const valueChange = vi.fn();
    input.addEventListener('wi-value-change', valueChange);

    const clear =
      input.shadowRoot?.querySelector<HTMLButtonElement>('.wi-input__clear');
    expect(clear).not.toBeNull();
    clear?.click();
    await input.updateComplete;

    expect(input.value).toBe('');
    expect(valueChange).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { name: undefined, value: '' } }),
    );
    expect(input.shadowRoot?.querySelector('.wi-input__clear')).toBeNull();
  });

  test('does not render a clear button when there is nothing to clear', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.clearable = true;
    document.body.append(input);
    await input.updateComplete;

    expect(input.shadowRoot?.querySelector('.wi-input__clear')).toBeNull();
  });

  test('renders the actual prefix/suffix value instead of the literal word', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.prefix = '$';
    input.suffix = { icon: 'e88a', content: 'USD' };
    document.body.append(input);
    await input.updateComplete;

    const prefix = input.shadowRoot?.querySelector('.wi-input__prefix');
    const suffixContent = input.shadowRoot?.querySelector(
      '.wi-input__suffix-content',
    );
    expect(prefix?.textContent?.trim()).toBe('$');
    expect(prefix?.textContent?.trim()).not.toBe('prefix');
    expect(suffixContent?.textContent?.trim()).toBe('USD');
    expect(
      input.shadowRoot?.querySelector('.wi-input__suffix-icon'),
    ).not.toBeNull();
  });

  test('toggles password visibility without a real visibility state stored as a spec prop', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.type = 'password';
    input.value = 'secret';
    document.body.append(input);
    await input.updateComplete;

    const native = input.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(native.type).toBe('password');

    const toggle = input.shadowRoot?.querySelector<HTMLButtonElement>(
      '.wi-input__visibility',
    );
    toggle?.click();
    await input.updateComplete;

    expect(
      (input.shadowRoot?.querySelector('input') as HTMLInputElement).type,
    ).toBe('text');
  });

  test('sets aria-invalid and aria-describedby for error/prompt', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.error = true;
    input.prompt = 'Required.';
    document.body.append(input);
    await input.updateComplete;

    const native = input.shadowRoot?.querySelector('input');
    expect(native?.getAttribute('aria-invalid')).toBe('true');
    const describedBy = native?.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(
      input.shadowRoot
        ?.getElementById(describedBy as string)
        ?.textContent?.trim(),
    ).toBe('Required.');
  });

  test('keeps readOnly and disabled distinct (no readOnly -> disabled bug)', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.readOnly = true;
    document.body.append(input);
    await input.updateComplete;

    const native = input.shadowRoot?.querySelector('input');
    expect(native?.readOnly).toBe(true);
    expect(native?.disabled).toBe(false);
  });

  test('associates the label explicitly via for/id instead of wrapping the control (a11y)', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.label = 'Email';
    input.clearable = true;
    input.value = 'x';
    document.body.append(input);
    await input.updateComplete;

    const label = input.shadowRoot?.querySelector('label');
    const control =
      input.shadowRoot?.querySelector<HTMLInputElement>('.wi-input__control');
    expect(label?.getAttribute('for')).toBe(control?.id);
    // The label must not wrap the clear button, or the button's content
    // would leak into the input's implicit accessible name.
    expect(label?.querySelector('.wi-input__clear')).toBeNull();
  });

  test('lays the prompt out below the field, not beside it (P0 #4)', async () => {
    const input = document.createElement('wi-input') as WiInput;
    input.prompt = 'Helper text';
    document.body.append(input);
    await input.updateComplete;

    expect(getComputedStyle(input).flexDirection).toBe('column');
  });

  test('applies the HTML attribute form for enum props', async () => {
    const input = document.createElement('wi-input');
    input.setAttribute('shape', 'line');
    input.setAttribute('size', 'large');
    input.setAttribute('usage', 'danger');
    document.body.append(input);
    await (input as WiInput).updateComplete;

    expect((input as WiInput).props.shape).toBe('line');
    expect((input as WiInput).props.size).toBe('large');
    expect((input as WiInput).props.usage).toBe('danger');
  });
});

describe('wiInputSpec', () => {
  test('falls back to defaults for invalid enum values and reports the issue', () => {
    const { props, issues } = wiInputSpec.resolve({
      shape: 'pill',
      size: 'huge',
      usage: 'bad',
      type: 'range',
    });

    expect(props.shape).toBe('rounded');
    expect(props.size).toBe('middle');
    expect(props.usage).toBe('normal');
    expect(props.type).toBe('text');
    expect(issues).toContainEqual(
      expect.objectContaining({
        prop: 'shape',
        expected: '"rectangle" | "rounded" | "line"',
      }),
    );
    expect(issues).toContainEqual(
      expect.objectContaining({
        prop: 'usage',
        expected: '"normal" | "safe" | "notice" | "caution" | "danger"',
      }),
    );
  });

  test('drops minLength when it exceeds maxLength', () => {
    const { props, issues } = wiInputSpec.resolve({
      minLength: 10,
      maxLength: 5,
    });

    expect(props.minLength).toBeUndefined();
    expect(props.maxLength).toBe(5);
    expect(issues).toContainEqual(
      expect.objectContaining({ prop: 'minLength' }),
    );
  });
});
