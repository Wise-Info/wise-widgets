import { css, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { renderPrompt, WiElement, type WiPropsResolved } from '#core';

import '../wi-icon/wi-icon';
import type { WiIconProps } from '../wi-icon/types';

import { wiSwitchSpec } from './spec';

import switchStyles from './wi-switch.scss?inline';

type Props = WiPropsResolved<typeof wiSwitchSpec>;
type SwitchValue = boolean | string | number;
type SwitchOptions = NonNullable<Props['options']>;
type SwitchOption = SwitchOptions[number];

/** HTML boolean-attribute convention for string values (see spec `value`). */
function toChecked(value: SwitchValue | undefined): boolean {
  if (typeof value === 'string') return value !== 'false' && value !== '';
  return Boolean(value);
}

let wiSwitchSequence = 0;

@customElement('wi-switch')
export class WiSwitch extends WiElement(wiSwitchSpec) {
  static override styles = css`
    ${unsafeCSS(switchStyles)}
  `;

  private hasSlotContent = false;

  private readonly promptId = `wi-switch-prompt-${++wiSwitchSequence}`;

  private handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const nodes = slot.assignedNodes({ flatten: true });
    this.hasSlotContent = nodes.some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && node.textContent?.trim() !== ''),
    );
    this.requestUpdate();
  }

  /** Typed [off, on] values of the two-option mode, or undefined in boolean mode. */
  private optionValues(
    props: Props,
  ): { off: SwitchValue; on: SwitchValue } | undefined {
    if (!props.options) return undefined;
    const [off, on] = props.options;
    return {
      off: off.value ?? off.label ?? false,
      on: on.value ?? on.label ?? true,
    };
  }

  private isChecked(props: Props): boolean {
    const values = this.optionValues(props);
    return values ? props.value === values.on : toChecked(props.value);
  }

  override render() {
    const props = this.props;
    const checked = this.isChecked(props);
    const showLabel = props.label !== undefined || this.hasSlotContent;

    const rootClasses = classMap({
      'wi-switch': true,
      'wi-switch--checked': checked,
    });
    const labelClasses = classMap({
      'wi-switch__label': true,
      'wi-switch__label--empty': !showLabel,
    });

    return html`
      <label class=${rootClasses} part="switch">
        <input
          part="input"
          class="wi-switch__input"
          type="checkbox"
          role="switch"
          name=${ifDefined(props.name)}
          value=${String(props.value ?? '')}
          .checked=${checked}
          ?required=${props.required}
          ?disabled=${props.disabled}
          aria-checked=${checked ? 'true' : 'false'}
          aria-readonly=${ifDefined(props.readOnly ? 'true' : undefined)}
          aria-invalid=${ifDefined(props.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(props.prompt ? this.promptId : undefined)}
          @click=${this.handleClick}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown} />
        <span
          part="track"
          class="wi-switch__track"
          aria-hidden="true">
          <span part="thumb" class="wi-switch__thumb"></span>
          ${this.renderTrackFaces(props.options)}
        </span>
        <span part="label" class=${labelClasses}>
          <slot @slotchange=${this.handleSlotChange}>${props.label ?? ''}</slot>
        </span>
      </label>
      ${renderPrompt(props, this.promptId)}
    `;
  }

  private renderTrackFaces(options: SwitchOptions | undefined) {
    if (!options) return null;
    const [off, on] = options;
    return html`
      <span class="wi-switch__option wi-switch__option--on">
        ${this.renderOptionContent(on)}
      </span>
      <span class="wi-switch__option wi-switch__option--off">
        ${this.renderOptionContent(off)}
      </span>
    `;
  }

  private renderOptionContent(option: SwitchOption) {
    const text =
      option.label ??
      (typeof option.value === 'string' || typeof option.value === 'number'
        ? option.value
        : undefined);
    return html`${this.renderOptionIcon(option.icon)}${
      text !== undefined && text !== ''
        ? html`<span class="wi-switch__option-label">${String(text)}</span>`
        : null
    }`;
  }

  private renderOptionIcon(icon: SwitchOption['icon']) {
    if (!icon) return null;
    const iconProps: Partial<WiIconProps> =
      typeof icon === 'object' ? icon : { icon };
    const codePoint =
      typeof iconProps.icon === 'string' ? iconProps.icon : undefined;
    return html`<wi-icon
      class="wi-switch__option-icon"
      .icon=${codePoint ?? 'e88a'}
      .decorative=${true}
      .size=${iconProps.size ?? 'inherit'}
      .weight=${iconProps.weight ?? '200'}></wi-icon>`;
  }

  private handleClick(event: MouseEvent) {
    const props = this.props;
    if (props.disabled || props.readOnly) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  private handleChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const props = this.props;
    if (props.disabled || props.readOnly) {
      // Native inputs have no readonly: keep focus, block the change, revert.
      input.checked = this.isChecked(props);
      return;
    }
    this.commit(input.checked);
  }

  private handleKeydown(event: KeyboardEvent) {
    if (event.key !== 'Enter') return;
    const props = this.props;
    if (props.disabled || props.readOnly) {
      event.preventDefault();
      return;
    }
    // role="switch" accepts Enter as well as Space; a native checkbox does not.
    event.preventDefault();
    const input = event.currentTarget as HTMLInputElement;
    input.checked = !input.checked;
    this.commit(input.checked);
  }

  private commit(checked: boolean) {
    const props = this.props;
    const values = this.optionValues(props);
    const value = values ? (checked ? values.on : values.off) : checked;
    this.value = value;
    this.emit('wi-value-change', { name: props.name, value });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-switch': WiSwitch;
  }
}
