import { afterEach, describe, expect, test, vi } from 'vitest';
import '#components/wi-code/wi-code';
import type { WiCode } from '#components/wi-code/wi-code';

afterEach(() => document.body.replaceChildren());

describe('wi-code', () => {
  test.each([
    ['jsx', 'const view = <Widget />;'],
    ['tsx', 'const view: JSX.Element = <Widget />;'],
    ['markdown', '# Heading'],
  ])('highlights %s', async (language, source) => {
    const el = document.createElement('wi-code') as WiCode;
    el.code = source;
    el.language = language;
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot?.querySelector('.token')).toBeTruthy());
    expect(el.shadowRoot?.querySelector('code')?.textContent).toBe(source);
  });

  test('keeps line numbers aligned with wrapped lines and labels the code region', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.code = `${'long '.repeat(35)}\nsecond`;
    el.wrap = true;
    el.style.width = '200px';
    el.setAttribute('aria-label', 'Example source');
    document.body.append(el);
    await el.updateComplete;
    const lines = el.shadowRoot?.querySelectorAll<HTMLElement>('.code-line');
    expect(lines?.length).toBe(2);
    expect(lines?.[0].getBoundingClientRect().height).toBeGreaterThan(lines?.[1].getBoundingClientRect().height ?? 0);
    expect(el.shadowRoot?.querySelector('[role="region"]')?.getAttribute('aria-label')).toBe('Example source');
  });
  test('highlights component text, preserves whitespace, and follows text changes', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.language = 'javascript';
    el.textContent = '  const value = 1;\n  value;';
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot?.querySelector('.token.keyword')).toBeTruthy());
    expect(el.shadowRoot?.querySelector('code')?.textContent).toBe('  const value = 1;\n  value;');
    el.textContent = 'let updated = 2;';
    await vi.waitFor(() => expect(el.shadowRoot?.querySelector('code')?.textContent).toBe('let updated = 2;'));
    el.code = '';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('code')?.textContent).toBe('');
  });
  test('language label is shown by default and can be hidden', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.language = 'html';
    document.body.append(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.language')?.textContent).toBe('html');
    el.showLanguage = false;
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.language')).toBeNull();
  });
  test('renders code safely and displays line numbers', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.code = '<script>alert(1)</script>\nsecond';
    document.body.append(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('code')?.textContent).toContain('<script>');
    expect(el.shadowRoot?.querySelector('script')).toBeNull();
    expect(el.shadowRoot?.querySelectorAll('.code-line').length).toBe(2);
  });

  test('unknown languages remain readable as plain text', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.code = 'hello world';
    el.language = 'unknown';
    document.body.append(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('code')?.textContent).toContain('hello world');
  });

  test('loads a language and highlights its syntax', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.code = 'const answer: number = 42;';
    el.language = 'typescript';
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot?.querySelector('.token.keyword')).toBeTruthy());
    expect(el.shadowRoot?.querySelector('code')?.textContent).toBe(el.code);
  });

  test('preserves multiline tokens and source text across lines', async () => {
    const el = document.createElement('wi-code') as WiCode;
    el.language = 'javascript';
    el.code = '/* first\n second */\nconst value = 1;';
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot?.querySelectorAll('.token.comment').length).toBe(2));
    expect(el.shadowRoot?.querySelector('code')?.textContent).toBe(el.code);
  });
});
