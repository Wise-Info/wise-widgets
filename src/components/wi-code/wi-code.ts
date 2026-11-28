import { css, html, LitElement, nothing, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import styles from './wi-code.scss?inline';

/** Split highlighted markup into logical lines while preserving nested tokens. */
function splitLines(source: string, highlighted?: string): string[] {
  const input = document.createElement('div');
  if (highlighted === undefined) input.textContent = source;
  else input.innerHTML = highlighted;
  const lines = [document.createElement('div')];
  let parents: Element[] = [];
  const walk = (node: Node): void => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? '').split('\n');
      parts.forEach((part, index) => {
        if (index) {
          lines.push(document.createElement('div'));
          const old = parents;
          parents = [];
          for (const ancestor of old) {
            const copy = ancestor.cloneNode(false) as Element;
            (parents.at(-1) ?? lines.at(-1)!).append(copy);
            parents.push(copy);
          }
        }
        (parents.at(-1) ?? lines.at(-1)!).append(document.createTextNode(part));
      });
    } else if (node instanceof Element) {
      const copy = node.cloneNode(false) as Element;
      (parents.at(-1) ?? lines.at(-1)!).append(copy);
      parents.push(copy);
      node.childNodes.forEach(walk);
      parents.pop();
    }
  };
  input.childNodes.forEach(walk);
  return lines.map((line) => line.innerHTML);
}

@customElement('wi-code')
export class WiCode extends LitElement {
  static override styles = css`${unsafeCSS(styles)}`;

  @property() code?: string;
  @property() language = 'plaintext';
  @property({ type: Boolean, attribute: 'show-language' }) showLanguage = true;
  @property({ type: Boolean }) highlight = true;
  @property({ type: Boolean, attribute: 'line-numbers' }) lineNumbers = true;
  @property({ type: Boolean }) wrap = false;
  @property({ type: Boolean }) bordered = true;
  @property({ type: Boolean, attribute: 'copy-button' }) copyButton = true;
  @property({ attribute: 'max-height' }) maxHeight = '';
  @property() heading = '';
  @property() description = '';
  @property({ attribute: 'aria-label' }) codeLabel = 'Code block';
  @property({ reflect: true }) theme: 'auto' | 'light' | 'dark' = 'auto';
  @state() private highlighted?: string;
  @state() private copied = false;
  @state() private content = '';
  private version = 0;
  private copyTimer?: ReturnType<typeof setTimeout>;
  private readonly contentObserver = new MutationObserver(() => this.readContent());

  private get source(): string {
    return this.code ?? this.content;
  }

  private readContent(): void {
    this.content = Array.from(this.childNodes)
      .filter((node) => !(node instanceof Element && node.hasAttribute('slot')))
      .map((node) => node.textContent ?? '')
      .join('');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.readContent();
    this.contentObserver.observe(this, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['slot'] });
  }

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('code') || changed.has('content') || changed.has('language') || changed.has('highlight')) {
      const version = ++this.version;
      this.highlighted = undefined;
      const source = this.source;
      if (this.highlight && this.language !== 'plaintext' && source) {
        void import('./highlight.js').then(({ highlightCode }) => highlightCode(source, this.language))
          .then((result) => { if (version === this.version) this.highlighted = result; })
          .catch(() => {});
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.contentObserver.disconnect();
    if (this.copyTimer) clearTimeout(this.copyTimer);
  }

  private async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.source);
      this.copied = true;
      clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => { this.copied = false; }, 1500);
    } catch { this.copied = false; }
  }

  override render() {
    return html`<div class="code ${this.bordered ? 'bordered' : ''} ${this.wrap ? 'wrap' : ''}">
      ${this.heading || (this.showLanguage && this.language !== 'plaintext') || this.copyButton ? html`<div class="header">
        ${this.heading ? html`<span class="title">${this.heading}</span>` : nothing}
        ${this.showLanguage && this.language !== 'plaintext' ? html`<span class="language">${this.language}</span>` : nothing}
        <slot name="actions"></slot>
        ${this.copyButton ? html`<button type="button" @click=${this.copy}>${this.copied ? 'Copied' : 'Copy'}</button>` : nothing}
      </div>` : nothing}
      <div class="body" role="region" aria-label=${this.codeLabel} style=${this.maxHeight ? `max-height: ${this.maxHeight}` : ''} tabindex="0">
        <pre class=${this.lineNumbers ? 'numbered' : ''} style=${`--line-digits: ${String(this.source.split('\n').length).length}`}><code>${splitLines(this.source, this.highlighted).map((line, index) => html`${index ? html`<span class="line-break" aria-hidden="true">\n</span>` : nothing}<span class="code-line">${unsafeHTML(line)}</span>`)}</code></pre>
      </div>
      ${this.description ? html`<div class="description">${this.description}</div>` : nothing}
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'wi-code': WiCode; } }
