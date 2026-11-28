import { html, LitElement, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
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
  @state() private activeExample = 0;
  @state() private tocOpen = false;
  @state() private sections: { title: string; element: HTMLElement }[] = [];
  private observer?: MutationObserver;

  private readonly collectSections = (): void => {
    const sections = Array.from(this.querySelectorAll<HTMLElement>('.docs-example__title')).map((heading) => {
      const title = heading.cloneNode(true) as HTMLElement;
      title.querySelector('.docs-example__index')?.remove();
      return { title: title.textContent?.trim() ?? '', element: heading };
    });
    if (sections.length === this.sections.length && sections.every((section, index) =>
      section.element === this.sections[index].element && section.title === this.sections[index].title)) return;
    this.sections = sections;
    this.updateActiveExample();
  };

  private readonly updateActiveExample = (): void => {
    let active = 0;
    this.sections.forEach((section, index) => {
      if (section.element.getBoundingClientRect().top <= 120) active = index;
    });
    this.activeExample = active;
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('scroll', this.updateActiveExample, { passive: true });
  }

  override disconnectedCallback(): void {
    window.removeEventListener('scroll', this.updateActiveExample);
    this.observer?.disconnect();
    this.observer = undefined;
    super.disconnectedCallback();
  }

  override updated(): void {
    if (!this.observer) {
      const article = this.querySelector('.docs-page');
      if (!article) return;
      this.observer = new MutationObserver(this.collectSections);
      this.observer.observe(article, { childList: true, subtree: true, characterData: true });
      this.collectSections();
    }
  }

  private goToExample(index: number): void {
    this.sections[index]?.element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    this.activeExample = index;
    this.tocOpen = false;
  }

  override render() {
    const page = this.page;
    if (!page) return nothing;

    return html`
      <div class="docs-page-layout">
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
      ${this.sections.length > 1 ? html`
        <nav class="docs-toc" aria-label="On this page">
          <div class="docs-toc__heading">On this page</div>
          <button class="docs-toc__toggle" type="button"
            aria-expanded=${this.tocOpen ? 'true' : 'false'}
            aria-controls="docs-toc-list"
            @click=${() => { this.tocOpen = !this.tocOpen; }}>On this page ${this.tocOpen ? '×' : '☰'}</button>
          <ul id="docs-toc-list" class="docs-toc__list" data-open=${this.tocOpen}>
            ${this.sections.map((section, index) => html`
              <li><button class="docs-toc__link" type="button"
                aria-current=${index === this.activeExample ? 'location' : 'false'}
                @click=${() => this.goToExample(index)}>${section.title}</button></li>
            `)}
          </ul>
        </nav>` : nothing}
      </div>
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
