import { html, LitElement } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';

import logoUrl from '../../.storybook/public/logo.svg';
import { pagesByCategory } from '../pages/index.js';

/**
 * Sidebar: brand, a collapsed `<select>` for narrow screens, and the category
 * grouped page list. Planned components render greyed out and are not links.
 */
@customElement('docs-nav')
export class DocsNav extends LitElement {
  /** Light DOM, like every other docs element (see docs-src/styles/index.scss). */
  override createRenderRoot(): HTMLElement {
    return this;
  }

  /** Current route id, without the leading `#/`. */
  @property({ type: String }) route = '';

  @query('.docs-nav-select') private select?: HTMLSelectElement;

  /** A `<select>` becomes "dirty" after user input, so keep its value in sync. */
  override updated(): void {
    const select = this.select;
    if (select && select.value !== this.route) select.value = this.route;
  }

  private readonly navigate = (event: Event): void => {
    const value = (event.target as HTMLSelectElement).value;
    if (value) window.location.hash = `#/${value}`;
  };

  override render() {
    const groups = pagesByCategory();

    return html`
      <aside class="docs-sidebar">
        <a
          class="docs-brand"
          href="#/colors"
          aria-label="Wise Widgets — home">
          <img
            class="docs-brand__logo"
            src=${logoUrl}
            alt=""
            width="200"
            height="32" />
        </a>

        <select
          class="docs-nav-select"
          aria-label="Jump to a page"
          @change=${this.navigate}>
          ${groups.map(
            (group) => html`<optgroup label=${group.category}>
              ${group.pages.map(
                (page) => html`<option
                  value=${page.id}
                  ?selected=${page.id === this.route}
                  ?disabled=${page.status === 'planned'}>
                  ${page.title}${page.status === 'planned' ? ' (planned)' : ''}
                </option>`,
              )}
            </optgroup>`,
          )}
        </select>

        <nav
          class="docs-nav"
          aria-label="Documentation pages">
          ${groups.map(
            (group) => html`<div class="docs-nav__group">
              <h2 class="docs-nav__heading">${group.category}</h2>
              ${
                group.pages.length === 0
                  ? html`<div class="docs-nav__empty">Nothing here yet</div>`
                  : html`<ul class="docs-nav__list">
                    ${group.pages.map((page) =>
                      page.status === 'planned'
                        ? html`<li>
                            <span
                              class="docs-nav__planned"
                              title="Planned — not implemented yet">
                              ${page.title}
                              <span class="docs-nav__tag">planned</span>
                            </span>
                          </li>`
                        : html`<li>
                            <a
                              class="docs-nav__link"
                              href="#/${page.id}"
                              aria-current=${
                                page.id === this.route ? 'page' : 'false'
                              }>
                              ${page.title}
                            </a>
                          </li>`,
                    )}
                  </ul>`
              }
            </div>`,
          )}
        </nav>

        <div class="docs-sidebar__footer">
          Lit 3 · Web Components<br />
          Hash routes: <code>#/wi-button</code>
        </div>
      </aside>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'docs-nav': DocsNav;
  }
}
