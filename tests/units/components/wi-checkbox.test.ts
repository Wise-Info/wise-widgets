import { afterEach, describe, expect, test, vi } from 'vitest';

import {
  type WiCheckbox,
  type WiCheckboxGroup,
  wiCheckboxGroupSpec,
  wiCheckboxSpec,
} from '#components';

import '#src/styles/index.scss';
import '#components/wi-checkbox/wi-checkbox.ts';
import '#components/wi-checkbox-group/wi-checkbox-group.ts';

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-checkbox', () => {
  test('renders with defaults', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    document.body.append(checkbox);
    await checkbox.updateComplete;

    const input = checkbox.shadowRoot?.querySelector('input');
    expect(input).toBeTruthy();
    expect(input?.type).toBe('checkbox');
    expect(input?.checked).toBe(false);
    expect(input?.disabled).toBe(false);
    expect(checkbox.getAttribute('size')).toBe('middle');
    expect(checkbox.getAttribute('usage')).toBe('normal');
  });

  test('falls back to label, then value, for the visible text', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.value = 'terms';
    document.body.append(checkbox);
    await checkbox.updateComplete;

    const label = checkbox.shadowRoot?.querySelector('.wi-checkbox__label');
    expect(label?.textContent?.trim()).toBe('terms');
  });

  test('sets the native input indeterminate DOM property (not an attribute)', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.indeterminate = true;
    document.body.append(checkbox);
    await checkbox.updateComplete;

    const input = checkbox.shadowRoot?.querySelector('input');
    expect(input?.indeterminate).toBe(true);
    expect(input?.hasAttribute('indeterminate')).toBe(false);
  });

  test('emits wi-value-change with name, value and checked on toggle', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.name = 'terms';
    checkbox.value = 'agreed';
    const change = vi.fn();
    checkbox.addEventListener('wi-value-change', change);

    document.body.append(checkbox);
    await checkbox.updateComplete;

    checkbox.shadowRoot?.querySelector<HTMLInputElement>('input')?.click();

    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'terms', value: 'agreed', checked: true },
      }),
    );
  });

  test('blocks the toggle when readOnly and reports aria-readonly', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.checked = true;
    checkbox.readOnly = true;
    const change = vi.fn();
    checkbox.addEventListener('wi-value-change', change);

    document.body.append(checkbox);
    await checkbox.updateComplete;

    const input = checkbox.shadowRoot?.querySelector<HTMLInputElement>('input');
    input?.click();
    await checkbox.updateComplete;

    expect(input?.checked).toBe(true);
    expect(change).not.toHaveBeenCalled();
    expect(input?.getAttribute('aria-readonly')).toBe('true');
  });

  test('keeps reflecting an externally set checked after a user click (P0 #1)', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    document.body.append(checkbox);
    await checkbox.updateComplete;

    const input = checkbox.shadowRoot?.querySelector<HTMLInputElement>('input');
    input?.click();
    await checkbox.updateComplete;
    expect(input?.checked).toBe(true);

    // Setting `checked` from outside, after the user's own click, must still
    // change the rendered box (a `?checked` attribute binding would not).
    checkbox.checked = false;
    await checkbox.updateComplete;
    expect(input?.checked).toBe(false);

    checkbox.checked = true;
    await checkbox.updateComplete;
    expect(input?.checked).toBe(true);
  });

  test('clears indeterminate once the user toggles the checkbox (P0 #2)', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.indeterminate = true;
    document.body.append(checkbox);
    await checkbox.updateComplete;

    const input = checkbox.shadowRoot?.querySelector<HTMLInputElement>('input');
    expect(input?.indeterminate).toBe(true);

    input?.click();
    await checkbox.updateComplete;

    expect(checkbox.indeterminate).toBe(false);
    expect(input?.indeterminate).toBe(false);
  });

  test('accepts the icon attribute for direct markup usage', async () => {
    const checkbox = document.createElement('wi-checkbox') as WiCheckbox;
    checkbox.setAttribute('icon', 'e88a');
    checkbox.setAttribute('label', 'Icon Start');

    document.body.append(checkbox);
    await checkbox.updateComplete;

    const icon = checkbox.shadowRoot?.querySelector('wi-icon');
    expect(icon).toBeTruthy();
    expect(icon?.icon).toBe('e88a');
  });
});

describe('wiCheckboxSpec.resolve', () => {
  test('falls back to default size for an invalid value and reports an issue', () => {
    const { props, issues } = wiCheckboxSpec.resolve({
      size: 'huge',
      usage: 'bad',
    });

    expect(props.size).toBe('middle');
    expect(props.usage).toBe('normal');
    expect(issues).toContainEqual(
      expect.objectContaining({
        prop: 'size',
        expected: expect.stringContaining('small'),
      }),
    );
    expect(issues).toContainEqual(
      expect.objectContaining({
        prop: 'usage',
        expected: expect.stringContaining('normal'),
      }),
    );
  });
});

describe('wi-checkbox-group', () => {
  test('renders one wi-checkbox per option and reflects the group value', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.name = 'notify';
    group.value = ['email'];
    group.options = [
      { label: 'Email', value: 'email' },
      { label: 'SMS', value: 'sms' },
    ];

    document.body.append(group);
    await group.updateComplete;

    const checkboxes = group.shadowRoot?.querySelectorAll('wi-checkbox');
    expect(checkboxes?.length).toBe(2);
    expect(checkboxes?.[0]?.checked).toBe(true);
    expect(checkboxes?.[1]?.checked).toBe(false);
  });

  test('toggles a value in and out on wi-value-change from an option', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.name = 'notify';
    group.value = ['email'];
    group.options = [
      { label: 'Email', value: 'email' },
      { label: 'SMS', value: 'sms' },
    ];
    const change = vi.fn();
    group.addEventListener('wi-value-change', change);

    document.body.append(group);
    await group.updateComplete;

    group.shadowRoot
      ?.querySelectorAll<WiCheckbox>('wi-checkbox')[1]
      ?.shadowRoot?.querySelector<HTMLInputElement>('input')
      ?.click();

    expect(group.value).toEqual(['email', 'sms']);
    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { name: 'notify', value: ['email', 'sms'] },
      }),
    );
  });

  test('select-all is checked when every option is selected and adds only non-disabled options', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.selectAll = true;
    group.options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
      { label: 'C', value: 'c', disabled: true },
    ];

    document.body.append(group);
    await group.updateComplete;

    const selectAll = group.shadowRoot?.querySelector<WiCheckbox>(
      '.wi-checkbox-group__select-all',
    );
    expect(selectAll?.checked).toBe(false);
    expect(selectAll?.indeterminate).toBe(false);

    selectAll?.shadowRoot?.querySelector<HTMLInputElement>('input')?.click();
    await group.updateComplete;

    expect(group.value).toEqual(['a', 'b']);
  });

  test('does not push required onto every option; the group carries aria-required instead (P0 #3)', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.required = true;
    group.options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ];

    document.body.append(group);
    await group.updateComplete;

    const checkboxes =
      group.shadowRoot?.querySelectorAll<WiCheckbox>('wi-checkbox');
    expect(checkboxes?.[0]?.required).not.toBe(true);
    expect(checkboxes?.[1]?.required).not.toBe(true);

    const wiGroup = group.shadowRoot?.querySelector('wi-group');
    expect(wiGroup?.getAttribute('aria-required')).toBe('true');
  });

  test('lays the prompt out below the group, not beside it (P0 #4)', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.options = [{ label: 'A', value: 'a' }];
    group.prompt = 'Helper text';

    document.body.append(group);
    await group.updateComplete;

    expect(getComputedStyle(group).flexDirection).toBe('column');
  });

  test('setAttribute usage reflects readonly and disabled', async () => {
    const group = document.createElement(
      'wi-checkbox-group',
    ) as WiCheckboxGroup;
    group.setAttribute('readonly', '');
    group.setAttribute('disabled', '');
    group.options = [{ label: 'A', value: 'a' }];

    document.body.append(group);
    await group.updateComplete;

    const checkbox = group.shadowRoot?.querySelector<WiCheckbox>('wi-checkbox');
    expect(checkbox?.readOnly).toBe(true);
    expect(checkbox?.disabled).toBe(true);
  });
});

describe('wiCheckboxGroupSpec.resolve', () => {
  test('reports empty options, duplicate values and unknown selected values', () => {
    const { issues } = wiCheckboxGroupSpec.resolve({
      options: [
        { label: 'A', value: 'dup' },
        { label: 'B', value: 'dup' },
      ],
      value: ['ghost'],
    });

    expect(issues).toContainEqual(expect.objectContaining({ prop: 'options' }));
    expect(issues).toContainEqual(expect.objectContaining({ prop: 'value' }));
  });

  test('falls back a non-array value to an empty array', () => {
    const { props, issues } = wiCheckboxGroupSpec.resolve({
      value: 'not-an-array',
    });

    expect(props.value).toEqual([]);
    expect(issues).toContainEqual(expect.objectContaining({ prop: 'value' }));
  });

  test('reports empty options for the default empty array', () => {
    const { issues } = wiCheckboxGroupSpec.resolve({});
    expect(issues).toContainEqual(
      expect.objectContaining({
        prop: 'options',
        expected: expect.stringContaining('non-empty'),
      }),
    );
  });
});
