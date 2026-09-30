import { html, LitElement, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';

import { navigablePages } from '../pages/index.js';
import type { DocPage } from '../pages/types.js';
import './docs-example.js';

/** Renders one {@link DocPage}: header, demos, and prev/next links. */
@customElement('docs-page-view')
export class DocsPageView extends LitElement {
  /** Light DOM, like every other docs element (see docs-src/styles/index.scss). */
  override createRenderRoot(): HTMLElement {
    return this;
  }

  @property({ attribute: false }) page?: DocPage;

  override render() {
    const page = this.page;
    if (!page) return nothing;

    return html`
      <article class="docs-page">
        <header class="docs-page__header">
          <div class="docs-page__eyebrow">${page.category}</div>
          <h1 class="docs-page__title">
            ${page.title}
            <span class="docs-badge docs-badge--${page.status}"
              >${page.status}</span
            >
          </h1>
          <p class="docs-page__summary">${page.summary}</p>
        </header>

        ${
          page.status === 'planned' || page.examples.length === 0
            ? html`<div class="docs-notice">
              ${
                page.status === 'planned'
                  ? html`<strong>Planned.</strong> <code>&lt;${page.id}&gt;</code>
                    is not implemented yet, so there is nothing to show. The
                    entry lives in the sidebar so the roadmap stays visible.`
                  : 'No examples yet.'
              }
            </div>`
            : nothing
        }

        <div class="docs-examples">
          ${repeat(
            page.examples,
            (_example, index) => `${page.id}:${index}`,
            (example, index) => html`<docs-example
              .example=${example}
              .ordinal=${index + 1}></docs-example>`,
          )}
        </div>

        ${this.renderPager(page)}
      </article>
    `;
  }

  private renderPager(page: DocPage) {
    const index = navigablePages.findIndex((entry) => entry.id === page.id);
    if (index < 0) return nothing;
    const previous = navigablePages[index - 1];
    const next = navigablePages[index + 1];
    if (!previous && !next) return nothing;

    return html`
      <nav class="docs-pager" aria-label="Page navigation">
        ${
          previous
            ? html`<a
              class="docs-pager__link docs-pager__link--prev"
              href="#/${previous.id}">
              <span class="docs-pager__hint">Previous</span>
              <span class="docs-pager__title">${previous.title}</span>
            </a>`
            : nothing
        }
        ${
          next
            ? html`<a
              class="docs-pager__link docs-pager__link--next"
              href="#/${next.id}">
              <span class="docs-pager__hint">Next</span>
              <span class="docs-pager__title">${next.title}</span>
            </a>`
            : nothing
        }
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'docs-page-view': DocsPageView;
  }
}
