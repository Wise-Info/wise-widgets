import { css, html, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { renderPrompt, WiElement, type WiPropsResolved } from '#core';

import '../wi-icon/wi-icon';

import { wiInputSpec } from './spec';

import inputStyles from './wi-input.scss?inline';

type Props = WiPropsResolved<typeof wiInputSpec>;
type Adornment = Props['prefix'];

let wiInputSequence = 0;

@customElement('wi-input')
export class WiInput extends WiElement(wiInputSpec) {
  static override styles = css`
    ${unsafeCSS(inputStyles)}
  `;

  /** Local: whether a password field currently reveals its value. Not a spec prop (no agent API). */
  @state() private showPassword = false;

  private readonly instanceId = ++wiInputSequence;
  private readonly inputId = `wi-input-control-${this.instanceId}`;
  private readonly promptId = `wi-input-prompt-${this.instanceId}`;

  override render() {
    const props = this.props;
    const isPassword = props.type === 'password';
    const nativeType = isPassword && this.showPassword ? 'text' : props.type;
    const showClear = props.clearable && props.value !== '';
    const placeholder =
      props.placeholder || (props.labelInside ? ' ' : undefined);

    const classes = classMap({
      'wi-input': true,
      'wi-input--label-inside': props.labelInside,
    });

    return html`
      <div
        class=${classes}
        part="root">
        <input
          id=${this.inputId}
          class="wi-input__control"
          part="input"
          type=${nativeType}
          name=${ifDefined(props.name)}
          .value=${props.value}
          placeholder=${ifDefined(placeholder)}
          ?required=${props.required}
          ?readonly=${props.readOnly}
          ?disabled=${props.disabled}
          maxlength=${ifDefined(props.maxLength)}
          minlength=${ifDefined(props.minLength)}
          autocomplete=${ifDefined(props.autoComplete || undefined)}
          aria-invalid=${ifDefined(props.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(props.prompt ? this.promptId : undefined)}
          @input=${this.handleInput}
          @change=${this.handleChange} />
        ${
          props.label
            ? html`<label
              for=${this.inputId}
              class="wi-input__label"
              part="label"
              >${props.label}</label
            >`
            : null
        }
        ${this.renderAdornment('prefix', props.prefix)}
        ${this.renderAdornment('suffix', props.suffix)}
        ${showClear ? this.renderClear() : null}
        ${isPassword ? this.renderVisibilityToggle() : null}
      </div>
      ${renderPrompt(props, this.promptId)}
    `;
  }

  private renderAdornment(kind: 'prefix' | 'suffix', value: Adornment) {
    if (!value) return null;
    const content = typeof value === 'string' ? value : value.content;
    const icon = typeof value === 'object' ? value.icon : undefined;
    if (!content && !icon) return null;

    return html`<span
      class="wi-input__${kind}"
      part=${kind}>
      ${
        icon
          ? html`<wi-icon
            class="wi-input__${kind}-icon"
            .icon=${icon}
            .decorative=${true}
            .size=${'inherit'}></wi-icon>`
          : null
      }
      ${
        content
          ? html`<span class="wi-input__${kind}-content">${content}</span>`
          : null
      }
    </span>`;
  }

  private renderClear() {
    return html`<button
      type="button"
      class="wi-input__clear"
      part="clear"
      aria-label="Clear value"
      @click=${this.handleClear}>
      <wi-icon
        icon="e5cd"
        .decorative=${true}
        .size=${'inherit'}></wi-icon>
    </button>`;
  }

  private renderVisibilityToggle() {
    return html`<button
      type="button"
      class="wi-input__visibility"
      part="visibility"
      aria-label=${this.showPassword ? 'Hide password' : 'Show password'}
      aria-pressed=${this.showPassword ? 'true' : 'false'}
      @click=${this.toggleVisibility}>
      <wi-icon
        icon=${this.showPassword ? 'e8f4' : 'e8f5'}
        .decorative=${true}
        .size=${'inherit'}></wi-icon>
    </button>`;
  }

  private handleInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.emit('wi-value-change', { name: this.props.name, value: input.value });
  }

  private handleChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.emit('wi-change', { name: this.props.name, value: input.value });
  }

  private handleClear() {
    this.value = '';
    this.emit('wi-value-change', { name: this.props.name, value: '' });
    this.emit('wi-change', { name: this.props.name, value: '' });
    (
      this.renderRoot.querySelector(
        '.wi-input__control',
      ) as HTMLInputElement | null
    )?.focus();
  }

  private toggleVisibility() {
    this.showPassword = !this.showPassword;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-input': WiInput;
  }
}
