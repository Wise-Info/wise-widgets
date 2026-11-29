import { afterEach, assert, describe, expect, test, vi } from 'vitest';

import '#components/wi-card/wi-card';

async function mountCard(markup: string) {
  const card = document.createElement('wi-card');
  card.innerHTML = markup;
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('wi-card', () => {
  test('projects the caller’s header, body, and footer into distinct slots', async () => {
    const card = await mountCard(
      '<h2 slot="header">Details</h2><p>In stock.</p><button slot="footer">View</button>',
    );
    assert(card.shadowRoot);
    const slots = Array.from(card.shadowRoot.querySelectorAll('slot'));

    expect(slots.map((slot) => slot.name)).toEqual(['header', '', 'footer']);
    expect(
      slots.map((slot) => slot.assignedElements()[0]?.textContent),
    ).toEqual(['Details', 'In stock.', 'View']);
  });

  test('optional regions take up space only while assigned content is present', async () => {
    const card = await mountCard('\n  Status update\n');
    const header = card.shadowRoot?.querySelector<HTMLSlotElement>(
      'slot[name="header"]',
    );
    const footer = card.shadowRoot?.querySelector<HTMLSlotElement>(
      'slot[name="footer"]',
    );
    assert(header && footer);
    const display = (slot: HTMLSlotElement) => getComputedStyle(slot).display;

    expect(display(header)).toBe('none');
    expect(display(footer)).toBe('none');

    const heading = document.createElement('h2');
    heading.slot = 'header';
    heading.textContent = 'Details';
    card.append(heading);

    await vi.waitFor(() => expect(display(header)).toBe('block'));

    heading.slot = 'footer';
    await vi.waitFor(() => {
      expect(display(header)).toBe('none');
      expect(display(footer)).toBe('block');
    });

    heading.remove();
    await vi.waitFor(() => expect(display(footer)).toBe('none'));
  });

  test('keeps focus and click activation with the slotted native button', async () => {
    const card = await mountCard(
      '<button slot="footer" type="button">View</button>',
    );
    const footer = card.shadowRoot?.querySelector<HTMLSlotElement>(
      'slot[name="footer"]',
    );
    const button = card.querySelector('button');
    assert(footer && button);
    const click = vi.fn();
    button.addEventListener('click', click);

    await vi.waitFor(() => expect(footer.assignedElements()).toEqual([button]));
    expect(card.tabIndex).toBe(-1);
    expect(card.hasAttribute('role')).toBe(false);
    button.focus();
    expect(document.activeElement).toBe(button);
    button.click();
    expect(click).toHaveBeenCalledTimes(1);
  });
});
