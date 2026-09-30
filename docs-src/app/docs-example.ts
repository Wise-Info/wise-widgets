import { html, LitElement, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import type { DocExample } from '../pages/types.js';
import { formatEventDetail, WI_EVENT_TYPES } from './wi-events.js';

type LogEntry = { time: string; type: string; detail: string };

const MAX_LOG_ENTRIES = 8;

/** Instance counter for unique tab/tabpanel ids (ARIA references). */
let instanceCount = 0;

function nextUid(): string {
  instanceCount += 1;
  return `docs-example-${instanceCount}`;
}

/**
 * Strips the shared leading indentation of a template literal so the snippet in
 * the code tab reads like hand-written markup.
 */
export function dedent(source: string): string {
  const lines = source.split('\n');
  while (lines.length > 0 && lines[0].trim() === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();

  const indents = lines
    .filter((line) => line.trim() !== '')
    .map((line) => line.length - line.trimStart().length);
  const min = indents.length > 0 ? Math.min(...indents) : 0;

  return lines
    .map((line) => (line.trim() === '' ? '' : line.slice(min)))
    .join('\n');
}

/**
 * One demo: live component + the exact markup that produced it + an event log.
 *
 * Renders into the light DOM (see `docs-src/styles/index.scss`) so library
 * token rules like `[size='small'] { --size: ... }` reach the demo components.
 */
@customElement('docs-example')
export class DocsExample extends LitElement {
  /** Light DOM: library document-level CSS must apply to demo components. */
  override createRenderRoot(): HTMLElement {
    return this;
  }

  @property({ attribute: false }) example?: DocExample;

  /** 1-based position on the page, shown next to the title. */
  @property({ type: Number }) ordinal = 1;

  @query('.docs-demo__canvas') private canvas?: HTMLElement;

  @state() private tab: 'html' | 'json' = 'html';
  @state() private logs: LogEntry[] = [];
  @state() private copied = false;

  /** Unique id prefix so ARIA tab/tabpanel references never collide. */
  private readonly uid = nextUid();

  /** The example currently mounted in the demo box. */
  private mountedExample?: DocExample;
  private attached?: { canvas: HTMLElement; types: readonly string[] };
  private copyTimer?: ReturnType<typeof setTimeout>;

  /** Normalized markup: single source for both the demo and the code tab. */
  private get source(): string {
    return dedent(this.example?.html ?? '');
  }

  private get jsonSource(): string {
    const json = this.example?.json;
    if (json === undefined) return '';
    return typeof json === 'string' ? json : JSON.stringify(json, null, 2);
  }

  private get hasJson(): boolean {
    return this.example?.json !== undefined;
  }

  private readonly handleEvent = (event: Event): void => {
    const now = new Date();
    const time = `${now.toLocaleTimeString('en-GB', { hour12: false })}.${String(
      now.getMilliseconds(),
    ).padStart(3, '0')}`;
    this.logs = [
      {
        time,
        type: event.type,
        detail: formatEventDetail((event as CustomEvent).detail),
      },
      ...this.logs,
    ].slice(0, MAX_LOG_ENTRIES);
  };

  override updated(): void {
    if (this.mountedExample === this.example) return;
    const canvas = this.canvas;
    if (!canvas) return;

    const remount = this.mountedExample !== undefined;
    this.mountedExample = this.example;

    if (remount) {
      this.detachLog();
      this.logs = [];
      this.tab = 'html';
    }
    this.attachLog(canvas);

    // Property-only props (items, itemsProps, object icons, ...) are assigned
    // by the page after the markup is in the DOM.
    this.example?.setup?.(canvas);
  }

  override disconnectedCallback(): void {
    this.detachLog();
    if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
    super.disconnectedCallback();
  }

  private attachLog(canvas: HTMLElement): void {
    for (const type of WI_EVENT_TYPES) {
      canvas.addEventListener(type, this.handleEvent as EventListener);
    }
    this.attached = { canvas, types: WI_EVENT_TYPES };
  }

  private detachLog(): void {
    const attached = this.attached;
    if (!attached) return;
    for (const type of attached.types) {
      attached.canvas.removeEventListener(
        type,
        this.handleEvent as EventListener,
      );
    }
    this.attached = undefined;
  }

  private selectTab(tab: 'html' | 'json'): void {
    this.tab = tab;
    this.copied = false;
  }

  private async copySource(): Promise<void> {
    const text = this.tab === 'json' ? this.jsonSource : this.source;
    try {
      await navigator.clipboard.writeText(text);
      this.copied = true;
    } catch {
      this.copied = false;
      return;
    }
    if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      if (this.isConnected) this.copied = false;
    }, 1200);
  }

  override render() {
    const example = this.example;
    if (!example) return nothing;

    const showJson = this.tab === 'json' && this.hasJson;

    return html`
      <section class="docs-example">
        <header class="docs-example__header">
          <h3 class="docs-example__title">
            <span class="docs-example__index"
              >${String(this.ordinal).padStart(2, '0')}</span
            >
            ${example.title}
          </h3>
          ${
            example.description
              ? html`<p class="docs-example__description">
                ${unsafeHTML(example.description)}
              </p>`
              : nothing
          }
        </header>

        <div class="docs-demo">
          <div class="docs-demo__canvas">${unsafeHTML(this.source)}</div>
        </div>

        <div class="docs-code">
          <div class="docs-code__tabs">
            <div
              class="docs-code__tablist"
              role="tablist"
              aria-label="Example source">
              <button
                type="button"
                role="tab"
                id="${this.uid}-tab-html"
                class="docs-code__tab"
                aria-selected=${this.tab === 'html'}
                aria-controls="${this.uid}-panel"
                @click=${() => this.selectTab('html')}>
                HTML
              </button>
              ${
                this.hasJson
                  ? html`<button
                    type="button"
                    role="tab"
                    id="${this.uid}-tab-json"
                    class="docs-code__tab"
                    aria-selected=${this.tab === 'json'}
                    aria-controls="${this.uid}-panel"
                    @click=${() => this.selectTab('json')}>
                    Agent JSON
                  </button>`
                  : nothing
              }
            </div>
            <button
              type="button"
              class="docs-code__copy"
              @click=${() => {
                void this.copySource();
              }}>
              ${this.copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre
            class="docs-code__pre"
            id="${this.uid}-panel"
            role="tabpanel"
            aria-labelledby="${this.uid}-tab-${this.tab}"
            ><code>${showJson ? this.jsonSource : this.source}</code></pre
          >
        </div>

        ${this.renderLog()}
      </section>
    `;
  }

  private renderLog() {
    return html`
      <div class="docs-events">
        <div class="docs-events__head">
          <span>Event log</span>
          ${
            this.logs.length > 0
              ? html`<button
                type="button"
                class="docs-events__clear"
                @click=${() => {
                  this.logs = [];
                }}>
                Clear
              </button>`
              : nothing
          }
        </div>
        <div class="docs-events__log">
          ${
            this.logs.length === 0
              ? html`<span class="docs-events__empty"
                >Interact with the demo — <code>wi-*</code> events show up
                here.</span
              >`
              : this.logs.map(
                  (entry) => html`<div class="docs-events__item">
                  <span class="docs-events__time">${entry.time}</span>
                  <span class="docs-events__type">${entry.type}</span>
                  <span class="docs-events__detail">${entry.detail}</span>
                </div>`,
                )
          }
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'docs-example': DocsExample;
  }
}
