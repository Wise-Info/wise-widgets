import { html, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';

import { DEFAULT_ROUTE, findPage } from '../pages/index.js';
import './docs-nav.js';
import './docs-page-view.js';

/** Reads the current hash route (`#/wi-button` -> `wi-button`). */
function readRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  const path = hash.replace(/^\/+/, '').split('?')[0].trim();
  return path === '' ? DEFAULT_ROUTE : path;
}

/**
 * Docs shell: sidebar + content, driven by the hash route.
 *
 * Renders into the light DOM so the library's document-level CSS tokens reach
 * every demo component (see `docs-src/styles/index.scss`).
 */
@customElement('docs-app')
export class DocsApp extends LitElement {
  override createRenderRoot(): HTMLElement {
    return this;
  }

  @state() private route: string = readRoute();

  /** Last route the side effects (scroll, focus, title) ran for. */
  private renderedRoute?: string;

  private readonly handleHashChange = (): void => {
    this.route = readRoute();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('hashchange', this.handleHashChange);
    this.route = readRoute();
    this.renderedRoute = this.route;
    // Make the default route shareable/copyable from the address bar.
    if (window.location.hash === '' || window.location.hash === '#') {
      window.history.replaceState(null, '', `#/${this.route}`);
    }
  }

  override disconnectedCallback(): void {
    window.removeEventListener('hashchange', this.handleHashChange);
    super.disconnectedCallback();
  }

  override updated(): void {
    const page = findPage(this.route);
    document.title = page
      ? `${page.title} · Wise Widgets`
      : 'Wise Widgets · Component showcase';

    if (this.renderedRoute !== this.route) {
      this.renderedRoute = this.route;
      window.scrollTo({ top: 0 });
      this.focusHeading();
    }
  }

  /** Move focus to the page heading so keyboard/screen-reader users follow. */
  private focusHeading(): void {
    requestAnimationFrame(() => {
      const heading =
        this.querySelector<HTMLHeadingElement>('.docs-page__title');
      if (!heading) return;
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    });
  }

  override render() {
    const page = findPage(this.route);

    return html`
      <div class="docs-app">
        <docs-nav .route=${this.route}></docs-nav>

        <main class="docs-main">
          ${
            page
              ? html`<docs-page-view .page=${page}></docs-page-view>`
              : html`<div class="docs-page">
                <div class="docs-notfound">
                  <div class="docs-page__eyebrow">Not found</div>
                  <h1 class="docs-page__title">#/${this.route}</h1>
                  <p class="docs-page__summary">
                    No page is registered for this route. Pick a page in the
                    sidebar, or start at
                    <a href="#/${DEFAULT_ROUTE}">${DEFAULT_ROUTE}</a>.
                  </p>
                </div>
              </div>`
          }
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'docs-app': DocsApp;
  }
}
