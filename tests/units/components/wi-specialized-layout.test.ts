import { describe, expect, test } from 'vitest';
import '../../../src/components/wi-button-group/wi-button-group';
import '../../../src/components/wi-radio-group/wi-radio-group';
import '../../../src/components/wi-checkbox-group/wi-checkbox-group';
import type { WiGroup } from '../../../src/components/wi-group/wi-group';

describe('specialized group layouts', () => {
  test.each(['wi-button-group', 'wi-radio-group', 'wi-checkbox-group'] as const)(
    '%s forwards the shared grid contract and whole selects a single flex row', async (tag) => {
      const group = document.createElement(tag);
      group.setAttribute('layout', 'grid');
      group.setAttribute('columns', '3');
      group.setAttribute('align-items', 'center');
      group.setAttribute('justify-content', 'end');
      group.setAttribute('justify-items', 'center');
      group.setAttribute('full-width', '');
      document.body.append(group);
      await group.updateComplete;
      const inner = group.shadowRoot?.querySelector<WiGroup>('wi-group');
      expect(inner).toBeTruthy();
      await inner?.updateComplete;
      expect(inner?.layout).toBe('grid');
      expect(inner?.columns).toBe('3');
      expect(inner?.alignItems).toBe('center');
      expect(inner?.justifyContent).toBe('end');
      expect(inner?.justifyItems).toBe('center');
      expect(inner?.fullWidth).toBe(true);
      group.setAttribute('direction', 'column');
      group.setAttribute('whole', '');
      await group.updateComplete;
      await inner?.updateComplete;
      expect(inner?.layout).toBe('flex');
      expect(inner?.wrap).toBe('nowrap');
      expect(inner?.direction).toBe('row');
      group.remove();
    },
  );

  test('selection options and unmanaged children coexist', async () => {
    const group = document.createElement('wi-radio-group');
    group.options = [{ label: 'Generated', value: 'generated' }];
    const child = document.createElement('span');
    child.textContent = 'Additional content';
    group.append(child);
    document.body.append(group);
    await group.updateComplete;
    expect(group.shadowRoot?.querySelectorAll('wi-radio').length).toBe(1);
    const slot = group.shadowRoot?.querySelector('slot');
    expect(slot?.assignedElements()).toContain(child);
    group.remove();
  });
  test.each(['wi-button-group', 'wi-radio-group', 'wi-checkbox-group'] as const)(
    '%s inline full-width sizes the host to its container', async (tag) => {
      const container = document.createElement('div');
      container.style.width = '600px';
      const group = document.createElement(tag);
      group.setAttribute('inline', '');
      group.setAttribute('full-width', '');
      container.append(group);
      document.body.append(container);
      await group.updateComplete;
      expect(group.getBoundingClientRect().width).toBeCloseTo(600, 0);
      container.remove();
    },
  );

  test.each(['wi-radio-group', 'wi-checkbox-group'] as const)(
    '%s button mode respects align-items', async (tag) => {
      const group = document.createElement(tag);
      group.button = true;
      group.alignItems = 'stretch';
      document.body.append(group);
      await group.updateComplete;
      const inner = group.shadowRoot?.querySelector<WiGroup>('wi-group');
      await inner?.updateComplete;
      const layout = inner?.shadowRoot?.querySelector<HTMLElement>('[part="inner"]');
      expect(layout && getComputedStyle(layout).alignItems).toBe('stretch');
      group.remove();
    },
  );

  test('select all preserves readonly and disabled option values and ignores unmanaged children', async () => {
    const group = document.createElement('wi-checkbox-group');
    group.selectAll = true;
    group.options = [
      { label: 'Readonly selected', value: 'readonly-selected', readOnly: true },
      { label: 'Readonly empty', value: 'readonly-empty', readOnly: true },
      { label: 'Disabled', value: 'disabled', disabled: true },
      { label: 'Enabled', value: 'enabled' },
    ];
    group.value = ['readonly-selected', 'disabled'];
    document.body.append(group);
    await group.updateComplete;
    const selectAll = group.shadowRoot?.querySelector<HTMLElement>('[part="select-all"]');
    selectAll?.dispatchEvent(new CustomEvent('wi-value-change', { bubbles: true, composed: true, detail: { checked: true } }));
    expect(group.value).toEqual(['readonly-selected', 'disabled', 'enabled']);
    await group.updateComplete;
    selectAll?.dispatchEvent(new CustomEvent('wi-value-change', { bubbles: true, composed: true, detail: { checked: false } }));
    expect(group.value).toEqual(['readonly-selected', 'disabled']);
    group.remove();
  });

  test('select all excludes group-level readonly and handles no editable options', async () => {
    const group = document.createElement('wi-checkbox-group');
    group.selectAll = true;
    group.optionsProps = { readOnly: true };
    group.options = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];
    group.value = ['a'];
    document.body.append(group);
    await group.updateComplete;
    const selectAll = group.shadowRoot?.querySelector('wi-checkbox');
    expect(selectAll?.disabled).toBe(true);
    expect(selectAll?.checked).toBe(false);
    selectAll?.dispatchEvent(new CustomEvent('wi-value-change', { bubbles: true, composed: true, detail: { checked: true } }));
    expect(group.value).toEqual(['a']);
    group.remove();
  });

  test('required checkbox group exposes a description on the actual group', async () => {
    const group = document.createElement('wi-checkbox-group');
    group.required = true;
    group.label = 'Options';
    document.body.append(group);
    await group.updateComplete;
    const wrapper = group.shadowRoot?.querySelector<WiGroup>('wi-group');
    await wrapper?.updateComplete;
    const semanticGroup = wrapper?.shadowRoot?.querySelector('[role="group"]');
    const descriptionId = semanticGroup?.getAttribute('aria-describedby');
    expect(descriptionId).toBeTruthy();
    expect(wrapper?.shadowRoot?.getElementById(descriptionId ?? '')?.textContent).toContain('Required');
    expect(wrapper?.hasAttribute('aria-required')).toBe(false);
    group.required = false;
    await group.updateComplete;
    await wrapper?.updateComplete;
    expect(semanticGroup?.hasAttribute('aria-describedby')).toBe(false);
    group.remove();
  });

});
