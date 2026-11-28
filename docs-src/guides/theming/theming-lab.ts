import { html, LitElement, unsafeCSS } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import { ALL_PRESETS, ALL_TOKEN_NAMES, BASE_PRESET, parseDeclarations } from './presets.js';
import type { ThemePreset } from './presets.js';
import themingLabStyles from './theming-lab.scss?inline';

/**
 * Foundations → theming lab.
 *
 * Renders every implemented `wi-*` component in common states inside a
 * wrapper element, plus a row of preset buttons. Clicking a preset ONLY sets
 * CSS custom properties on that wrapper (`style.setProperty`) — it never
 * touches `:root`, never adds a stylesheet, and never edits component
 * markup/attributes. That is the whole point of the exercise: can the
 * library be restyled purely through tokens? The active preset's CSS text is
 * shown, unmodified, in the textarea below the switcher.
 *
 * Light DOM (see docs-src/README.md): the specimen contains real `wi-*`
 * elements, and the library's `[size='small']`-style token rules
 * (src/styles/sizes.scss) are document-level selectors that do not cross a
 * shadow boundary.
 */
@customElement('docs-theming-lab')
export class DocsThemingLab extends LitElement {
  @state() private activePresetId = BASE_PRESET.id;

  @query('.theming-lab__specimen') private specimenEl?: HTMLElement;

  override createRenderRoot(): HTMLElement {
    return this;
  }

  private get _activePreset(): ThemePreset {
    return ALL_PRESETS.find((preset) => preset.id === this.activePresetId) ?? BASE_PRESET;
  }

  private _applyPreset(id: string): void {
    this.activePresetId = id;
    const el = this.specimenEl;
    if (!el) return;

    // Clear every token any preset might have set, then apply only the
    // active preset's declarations — presets never stack on one another.
    for (const name of ALL_TOKEN_NAMES) el.style.removeProperty(name);

    const preset = ALL_PRESETS.find((p) => p.id === id) ?? BASE_PRESET;
    for (const { name, value } of parseDeclarations(preset.css)) {
      el.style.setProperty(name, value);
    }
  }

  private _renderSwitcher() {
    return html`
      <div class="theming-lab__switcher" role="group" aria-label="Theme preset">
        ${ALL_PRESETS.map(
          (preset) => html`
            <button
              type="button"
              class="theming-lab__preset-btn ${preset.id === this.activePresetId ? 'is-active' : ''}"
              aria-pressed="${preset.id === this.activePresetId}"
              @click="${() => this._applyPreset(preset.id)}"
            >
              ${preset.label}
            </button>
          `,
        )}
      </div>
      <p class="theming-lab__blurb">${this._activePreset.blurb}</p>
    `;
  }

  private _renderCssPanel() {
    return html`
      <div class="theming-lab__css-panel">
        <div class="theming-lab__css-head">
          <span>Active preset CSS</span>
          <code class="theming-lab__css-target"
            >applied to <strong>.theming-lab__specimen</strong>, not :root</code
          >
        </div>
        <textarea class="theming-lab__css-textarea" readonly rows="16" .value="${this._activePreset.css}"></textarea>
      </div>
    `;
  }

  private _renderSpecimen() {
    return html`
      <div class="theming-lab__specimen">
        <section class="theming-lab__section">
          <h3>wi-button</h3>
          <div class="theming-lab__row">
            <wi-button id="lab-btn-major" type="major">Major</wi-button>
            <wi-button type="minor">Minor</wi-button>
            <wi-button type="text">Text</wi-button>
            <wi-button type="major" shape="capsule">Capsule</wi-button>
            <wi-button type="major" shape="rectangle">Rectangle</wi-button>
            <wi-button type="minor" usage="danger">Danger</wi-button>
            <wi-button type="major" disabled>Disabled</wi-button>
            <wi-button type="major" size="small">Small</wi-button>
            <wi-button type="major" size="large">Large</wi-button>
          </div>
          <h4>wi-button-group</h4>
          <div class="theming-lab__row">
            <wi-button-group id="theming-lab-bg" whole></wi-button-group>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-icon</h3>
          <div class="theming-lab__row theming-lab__row--baseline">
            <wi-icon id="lab-icon" icon="e8b8" size="small"></wi-icon>
            <wi-icon icon="e8b8" size="middle"></wi-icon>
            <wi-icon icon="e8b8" size="large"></wi-icon>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-divider &amp; wi-flex</h3>
          <wi-divider label="Section"></wi-divider>
          <div class="theming-lab__row">
            <wi-flex gap="2">
              <wi-button type="minor" size="small">One</wi-button>
              <wi-button type="minor" size="small">Two</wi-button>
              <wi-button type="minor" size="small">Three</wi-button>
            </wi-flex>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-group</h3>
          <wi-group label="Actions" gap="2">
            <wi-button type="minor" size="small">Save</wi-button>
            <wi-button type="text" size="small">Cancel</wi-button>
          </wi-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-radio / wi-radio-group</h3>
          <div class="theming-lab__row">
            <wi-radio label="Standalone" checked></wi-radio>
            <wi-radio label="Disabled" disabled></wi-radio>
          </div>
          <wi-radio-group id="theming-lab-rg" label="Plan" name="theming-lab-plan"></wi-radio-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-checkbox / wi-checkbox-group</h3>
          <div class="theming-lab__row">
            <wi-checkbox label="Checked" checked></wi-checkbox>
            <wi-checkbox label="Indeterminate" indeterminate></wi-checkbox>
            <wi-checkbox label="Disabled" disabled></wi-checkbox>
          </div>
          <wi-checkbox-group
            id="theming-lab-cg"
            label="Toppings"
            name="theming-lab-toppings"
            error
            prompt="Pick at least one"
          ></wi-checkbox-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-input</h3>
          <div class="theming-lab__row">
            <wi-input id="lab-input-name" label="Name" placeholder="Ada Lovelace"></wi-input>
            <wi-input label="Amount" prefix="$" usage="danger" error prompt="Required"></wi-input>
            <wi-input label="Disabled" value="Read only" disabled></wi-input>
            <wi-input label="Floating" label-inside placeholder="Floating label"></wi-input>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-switch</h3>
          <div class="theming-lab__row">
            <wi-switch label="Notifications" checked></wi-switch>
            <wi-switch label="Beta features"></wi-switch>
            <wi-switch label="Disabled" disabled></wi-switch>
            <wi-switch label="Error" error prompt="Turn this on"></wi-switch>
          </div>
        </section>
      </div>
    `;
  }

  override firstUpdated(): void {
    this._applyPreset(this.activePresetId);
    this._wireCollectionProps();
  }

  private _wireCollectionProps(): void {
    // Collection props (`items`/`itemsProps`) are object/array data and
    // cannot be expressed as attributes — same rule the component doc pages
    // follow (docs-src/README.md: "attributes in html, everything else in
    // setup").
    const buttonGroup = this.querySelector<HTMLElementTagNameMap['wi-button-group']>(
      '#theming-lab-bg',
    );
    if (buttonGroup) {
      buttonGroup.items = [
        { label: 'Day', value: 'day' },
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' },
      ];
    }

    const radioGroup = this.querySelector<HTMLElementTagNameMap['wi-radio-group']>(
      '#theming-lab-rg',
    );
    if (radioGroup) {
      radioGroup.options = [
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro' },
        { label: 'Enterprise', value: 'enterprise', disabled: true },
      ];
      radioGroup.value = 'pro';
    }

    const checkboxGroup = this.querySelector<HTMLElementTagNameMap['wi-checkbox-group']>(
      '#theming-lab-cg',
    );
    if (checkboxGroup) {
      checkboxGroup.options = [
        { label: 'Cheese', value: 'cheese' },
        { label: 'Olives', value: 'olives' },
        { label: 'Mushrooms', value: 'mushrooms' },
      ];
      checkboxGroup.value = ['cheese'];
    }
  }

  render() {
    return html`
      <style>
        ${unsafeCSS(themingLabStyles)}
      </style>
      <div class="theming-lab">
        ${this._renderSwitcher()}
        <div class="theming-lab__layout">
          ${this._renderSpecimen()}
          ${this._renderCssPanel()}
        </div>
      </div>
    `;
  }
}

export default DocsThemingLab;
