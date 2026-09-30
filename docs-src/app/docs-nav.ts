import { html, LitElement } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';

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
          <svg
            class="docs-brand__mark"
            viewBox="0 0 64 64"
            aria-hidden="true"
            focusable="false">
            <path
              fill="currentColor"
              d="M31 4l-6 16a8 8 0 0 1-5 5l-16 6a1.4 1.1 0 0 0 0 2l16 6a8 8 0 0 1 5 5l6 16a1.1 1.4 0 0 0 2 0l6-16a8 8 0 0 1 5-5l16-6a1.4 1.1 0 0 0 0-2l-16-6a8 8 0 0 1-5-5l-6-16a1.1 1.4 0 0 0-2 0z" />
          </svg>
          <span class="docs-brand__text">
            <span class="docs-brand__title">Wise Widgets</span>
            <span class="docs-brand__subtitle">Component showcase</span>
          </span>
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
