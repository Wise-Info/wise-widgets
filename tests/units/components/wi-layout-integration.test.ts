import { afterEach, describe, expect, test } from 'vitest';
import '#components/wi-flex/wi-flex';
import '#components/wi-grid/wi-grid';
import '#components/wi-group/wi-group';

afterEach(() => document.body.replaceChildren());

describe('shared layout behavior', () => {
  test('grid arranges slotted children in requested columns with gap', async () => {
    const grid = document.createElement('wi-grid');
    grid.setAttribute('columns', '3');
    grid.setAttribute('gap', '1');
    grid.innerHTML = '<span>one</span><span>two</span><span>three</span>';
    document.body.append(grid);
    await grid.updateComplete;
    const style = getComputedStyle(grid);
    expect(style.display).toBe('grid');
    expect(style.gridTemplateColumns.split(' ')).toHaveLength(3);
    expect(style.gap).toBe('8px');
    expect(grid.shadowRoot?.querySelector('slot')?.assignedElements()).toHaveLength(3);
  });

  test('group switches layout dynamically while preserving items fallback and label', async () => {
    const group = document.createElement('wi-group');
    group.label = 'Related';
    group.items = [{ label: 'One' }, { label: 'Two' }];
    document.body.append(group);
    await group.updateComplete;
    const inner = group.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
    expect(getComputedStyle(inner).display).toBe('flex');
    group.setAttribute('layout', 'grid');
    group.setAttribute('columns', '2');
    await group.updateComplete;
    expect(getComputedStyle(inner).display).toBe('grid');
    expect(getComputedStyle(inner).gridTemplateColumns.split(' ')).toHaveLength(2);
    expect(group.shadowRoot?.querySelector('[part="label"]')?.textContent).toBe('Related');
    expect(inner.textContent).toContain('One');
    group.append(document.createElement('span'));
    await group.updateComplete;
    expect(inner.querySelector('slot')?.assignedElements()).toHaveLength(1);
    group.setAttribute('layout', 'flex');
    await group.updateComplete;
    expect(getComputedStyle(inner).display).toBe('flex');
  });
});

describe('grid validation and defaults', () => {
  test('invalid columns fall back and inline grid stays layout-only', async () => {
    const grid = document.createElement('wi-grid');
    grid.setAttribute('columns', '100');
    grid.setAttribute('inline', '');
    grid.append(document.createElement('span'));
    document.body.append(grid);
    await grid.updateComplete;
    expect(getComputedStyle(grid).display).toBe('inline-grid');
    expect(getComputedStyle(grid).gridTemplateColumns.split(' ')).toHaveLength(1);
    expect(grid.shadowRoot?.querySelector('[role="group"]')).toBeNull();
  });

  test('flex and group share layout defaults', async () => {
    const flex = document.createElement('wi-flex');
    const group = document.createElement('wi-group');
    document.body.append(flex, group);
    await Promise.all([flex.updateComplete, group.updateComplete]);
    const inner = group.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
    expect(getComputedStyle(flex).gap).toBe('16px');
    expect(getComputedStyle(flex).flexWrap).toBe('nowrap');
    expect(getComputedStyle(inner).gap).toBe('16px');
    expect(getComputedStyle(inner).flexWrap).toBe('nowrap');
    expect(getComputedStyle(inner).alignItems).toBe('stretch');
  });
});

describe('specialized group compatibility', () => {
  test('button group retains its nested items and whole styling', async () => {
    await import('#components/wi-button-group/wi-button-group');
    const buttons = document.createElement('wi-button-group');
    buttons.items = [{ label: 'First' }, { label: 'Second' }];
    buttons.whole = true;
    buttons.label = 'Actions';
    document.body.append(buttons);
    await buttons.updateComplete;
    const group = buttons.shadowRoot?.querySelector('wi-group');
    expect(group).toBeTruthy();
    await group?.updateComplete;
    const inner = group?.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
    expect(getComputedStyle(inner).gap).toBe('0px');
    expect(group?.shadowRoot?.querySelector('[part="label"]')?.textContent).toBe('Actions');
    expect(buttons.shadowRoot?.querySelectorAll('wi-button')).toHaveLength(2);
  });

  test('radio and checkbox groups retain whole styling and group labels', async () => {
    await import('#components/wi-radio-group/wi-radio-group');
    await import('#components/wi-checkbox-group/wi-checkbox-group');
    const radio = document.createElement('wi-radio-group');
    radio.label = 'Radio';
    radio.options = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];
    radio.button = true;
    radio.whole = true;
    const checks = document.createElement('wi-checkbox-group');
    checks.label = 'Checkbox';
    checks.options = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];
    checks.button = true;
    checks.whole = true;
    document.body.append(radio, checks);
    await Promise.all([radio.updateComplete, checks.updateComplete]);
    for (const widget of [radio, checks]) {
      const group = widget.shadowRoot?.querySelector('wi-group');
      await group?.updateComplete;
      const inner = group?.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
      expect(getComputedStyle(inner).gap).toBe('0px');
      expect(group?.shadowRoot?.querySelector('[part="label"]')?.textContent).toBe(widget.label);
    }
  });
});

describe('group grid sizing', () => {
  for (const label of [undefined, 'Choices']) {
    test(`grid fills available group width with label ${label ?? 'absent'} and switching layout preserves available width`, async () => {
      const group = document.createElement('wi-group');
      group.style.width = '600px';
      group.label = label;
      group.innerHTML = '<span>One</span><span>Two</span><span>Three</span>';
      const parent = document.createElement('div');
      parent.style.width = '700px';
      parent.append(group);
      document.body.append(parent);
      await group.updateComplete;
      const inner = group.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
      const flexWidth = inner.getBoundingClientRect().width;
      group.setAttribute('layout', 'grid');
      group.setAttribute('columns', '3');
      await group.updateComplete;
      expect(inner.getBoundingClientRect().width).toBeGreaterThan(450);
      expect(getComputedStyle(inner).gridTemplateColumns.split(' ')).toHaveLength(3);
      group.setAttribute('layout', 'flex');
      await group.updateComplete;
      expect(inner.getBoundingClientRect().width).toBeCloseTo(flexWidth, 1);
    });
  }
});

test('nested invalid columns do not inherit the ancestor column count', async () => {
  const outer = document.createElement('wi-grid');
  outer.columns = '3';
  const inner = document.createElement('wi-grid');
  inner.setAttribute('columns', '100');
  inner.append(document.createElement('span'));
  outer.append(inner);
  const outerGroup = document.createElement('wi-group');
  outerGroup.layout = 'grid';
  outerGroup.columns = '3';
  const innerGroup = document.createElement('wi-group');
  innerGroup.layout = 'grid';
  innerGroup.setAttribute('columns', '100');
  innerGroup.append(document.createElement('span'));
  outerGroup.append(innerGroup);
  document.body.append(outer, outerGroup);
  await Promise.all([outer.updateComplete, inner.updateComplete, outerGroup.updateComplete, innerGroup.updateComplete]);
  expect(getComputedStyle(inner).gridTemplateColumns.split(' ')).toHaveLength(1);
  const groupInner = innerGroup.shadowRoot?.querySelector('[part="inner"]') as HTMLElement;
  expect(getComputedStyle(groupInner).gridTemplateColumns.split(' ')).toHaveLength(1);
});

describe('unified CSS layout contract', () => {
  test('flex and group apply the same CSS properties and defaults', async () => {
    const flex = document.createElement('wi-flex');
    const group = document.createElement('wi-group');
    flex.alignItems = 'center'; flex.justifyContent = 'space-between'; flex.direction = 'column';
    group.alignItems = 'center'; group.justifyContent = 'space-between'; group.direction = 'column';
    document.body.append(flex, group);
    await Promise.all([flex.updateComplete, group.updateComplete]);
    const inner = group.shadowRoot!.querySelector('[part="inner"]')!;
    for (const el of [flex, inner]) {
      const style = getComputedStyle(el);
      expect(style.alignItems).toBe('center');
      expect(style.justifyContent).toBe('space-between');
      expect(style.flexDirection).toBe('column');
      expect(style.gap).toBe('16px');
      expect(style.flexWrap).toBe('nowrap');
    }
    expect(flex.getAttribute('align-items')).toBe('center');
    expect(group.getAttribute('justify-content')).toBe('space-between');
  });

  test('grid and group use the same grid item alignment', async () => {
    const grid = document.createElement('wi-grid');
    const group = document.createElement('wi-group');
    for (const el of [grid, group]) {
      el.setAttribute('columns', '3');
      el.setAttribute('align-items', 'center');
      el.setAttribute('justify-items', 'end');
      el.setAttribute('justify-content', 'center');
    }
    group.layout = 'grid';
    document.body.append(grid, group);
    await Promise.all([grid.updateComplete, group.updateComplete]);
    for (const el of [grid, group.shadowRoot!.querySelector('[part="inner"]')!]) {
      const style = getComputedStyle(el);
      expect(style.display).toBe('grid');
      expect(style.alignItems).toBe('center');
      expect(style.justifyItems).toBe('end');
      expect(style.justifyContent).toBe('center');
      expect(style.gridTemplateColumns.split(' ')).toHaveLength(3);
    }
  });

  test('items and formatted children both appear in order and respond to updates', async () => {
    const group = document.createElement('wi-group');
    group.items = [{ label: 'Generated one' }, { label: 'Generated two' }];
    group.layout = 'grid'; group.columns = '3'; group.style.width = '600px';
    group.innerHTML = '\n  <span>Child</span>\n';
    document.body.append(group);
    await group.updateComplete;
    const inner = group.shadowRoot!.querySelector('[part="inner"]')!;
    const slot = inner.querySelector('slot')!;
    expect(inner.querySelectorAll('[part~="item"]')).toHaveLength(2);
    expect(inner.textContent).toContain('Generated one');
    expect(slot.assignedElements()[0]?.textContent).toBe('Child');
    expect(inner.firstElementChild?.textContent).toContain('Generated one');
    const generated = inner.querySelector<HTMLElement>('[part~=item]')!;
    const child = slot.assignedElements()[0] as HTMLElement;
    expect(child.getBoundingClientRect().left).toBeGreaterThan(generated.getBoundingClientRect().right);
    expect(child.getBoundingClientRect().top).toBeCloseTo(generated.getBoundingClientRect().top, 0);
    group.items = [{ label: 'Replacement' }];
    await group.updateComplete;
    expect(inner.querySelectorAll('[part~="item"]')).toHaveLength(1);
    expect(inner.textContent).toContain('Replacement');
    expect(slot.assignedElements()).toHaveLength(1);
  });

  test('invalid nested attributes reset to local defaults and dynamic changes apply', async () => {
    const outer = document.createElement('wi-group');
    const inner = document.createElement('wi-group');
    outer.setAttribute('align-items', 'center');
    inner.setAttribute('align-items', 'invalid');
    inner.setAttribute('justify-content', 'invalid');
    outer.append(inner); document.body.append(outer);
    await Promise.all([outer.updateComplete, inner.updateComplete]);
    const target = inner.shadowRoot!.querySelector('[part="inner"]')!;
    expect(getComputedStyle(target).alignItems).toBe('stretch');
    expect(getComputedStyle(target).justifyContent).toBe('start');
    inner.alignItems = 'end';
    await inner.updateComplete;
    expect(getComputedStyle(target).alignItems).toBe('end');
    inner.removeAttribute('align-items');
    await inner.updateComplete;
    expect(getComputedStyle(target).alignItems).toBe('stretch');
  });
});

describe('group flex full width geometry', () => {
  for (const label of [undefined, 'Actions']) {
    for (const inline of [false, true]) {
      test(`uses available width for flex justification: label=${label ?? 'none'}, inline=${inline}`, async () => {
        const parent = document.createElement('div');
        parent.style.width = '600px';
        const group = document.createElement('wi-group');
        group.label = label;
        group.inline = inline;
        group.fullWidth = true;
        group.justifyContent = 'space-between';
        group.innerHTML = '<span>One</span><span>Two</span>';
        parent.append(group); document.body.append(parent);
        await group.updateComplete;
        const inner = group.shadowRoot!.querySelector<HTMLElement>('[part="inner"]')!;
        const children = group.querySelectorAll('span');
        expect(inner.getBoundingClientRect().width).toBeGreaterThan(500);
        expect(children[1].getBoundingClientRect().right - children[0].getBoundingClientRect().left).toBeGreaterThan(500);
        group.fullWidth = false;
        await group.updateComplete;
        if (inline) expect(inner.getBoundingClientRect().width).toBeLessThan(200);
        else expect(inner.getBoundingClientRect().width).toBeGreaterThan(500);
      });
    }
  }
});

describe('group explicit CSS width geometry', () => {
  for (const label of [undefined, 'Actions']) {
    for (const inline of [false, true]) {
      test(`honors CSS width and switches layout: label=${label ?? 'none'}, inline=${inline}`, async () => {
        const parent = document.createElement('div');
        parent.style.width = '700px';
        const group = document.createElement('wi-group');
        group.style.width = '600px';
        group.label = label; group.inline = inline;
        group.justifyContent = 'space-between';
        group.innerHTML = '<span>One</span><span>Two</span>';
        parent.append(group); document.body.append(parent);
        await group.updateComplete;
        const inner = group.shadowRoot!.querySelector<HTMLElement>('[part="inner"]')!;
        const children = group.querySelectorAll('span');
        expect(inner.getBoundingClientRect().width).toBeGreaterThan(500);
        expect(children[1].getBoundingClientRect().right - children[0].getBoundingClientRect().left).toBeGreaterThan(500);
        group.layout = 'grid'; group.columns = '2';
        await group.updateComplete;
        expect(inner.getBoundingClientRect().width).toBeGreaterThan(500);
        expect(getComputedStyle(inner).gridTemplateColumns.split(' ')).toHaveLength(2);
        group.layout = 'flex';
        await group.updateComplete;
        expect(inner.getBoundingClientRect().width).toBeGreaterThan(500);
        if (inline) {
          group.style.removeProperty('width');
          await group.updateComplete;
          expect(inner.getBoundingClientRect().width).toBeLessThan(200);
        }
      });
    }
  }
});
