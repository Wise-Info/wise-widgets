import { css, html, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { WiElement, type WiPropsResolved } from '#core';

import '../wi-icon/wi-icon';
import type { WiIconProps } from '../wi-icon/types';

import { wiCheckboxSpec } from './spec';

import checkboxStyles from './wi-checkbox.scss?inline';

type Props = WiPropsResolved<typeof wiCheckboxSpec>;

@customElement('wi-checkbox')
export class WiCheckbox extends WiElement(wiCheckboxSpec) {
  static override styles = css`
    ${unsafeCSS(checkboxStyles)}
  `;

  @query('.wi-checkbox__input') private inputEl?: HTMLInputElement;

  override render() {
    const props = this.props;
    const fallbackLabel =
      props.label || (props.value !== undefined ? String(props.value) : '');

    const classes = classMap({
      'wi-checkbox': true,
      'icon-at-end': props.iconPosition === 'end',
      'icon-only': props.iconOnly,
    });

    return html`<label
      class=${classes}
      part="checkbox">
      <input
        part="input"
        class="wi-checkbox__input"
        type="checkbox"
        name=${ifDefined(props.name)}
        value=${ifDefined(props.value !== undefined ? String(props.value) : undefined)}
        .checked=${props.checked}
        ?required=${props.required}
        ?disabled=${props.disabled}
        aria-disabled=${ifDefined(props.disabled ? 'true' : undefined)}
        aria-readonly=${ifDefined(props.readOnly ? 'true' : undefined)}
        @click=${this.handleClick}
        @change=${this.handleChange} />
      <span
        part="control"
        class="wi-checkbox__control">
        <span
          part="symbol"
          class="wi-checkbox__symbol"></span>
        ${this.renderIcon(props.icon)}
        <span
          part="label"
          class="wi-checkbox__label">
          <slot>${fallbackLabel}</slot>
        </span>
      </span>
    </label>`;
  }

  protected override updated(changed: PropertyValues) {
    super.updated(changed);
    // Checkboxes have no HTML "indeterminate" attribute; it must be set as a DOM property.
    if (this.inputEl) this.inputEl.indeterminate = this.props.indeterminate;
  }

  private renderIcon(icon: Props['icon']) {
    if (!icon) return null;
    const iconProps: Partial<WiIconProps> =
      typeof icon === 'object' ? icon : { icon };
    return html`<wi-icon
      class="wi-checkbox__icon"
      .icon=${iconProps.icon ?? 'e88a'}
      .decorative=${true}
      .size=${iconProps.size ?? 'inherit'}
      .weight=${iconProps.weight ?? '100'}></wi-icon>`;
  }

  private handleClick(event: MouseEvent) {
    // Checkboxes have no native readonly; block the toggle before it happens.
    if (this.props.readOnly) event.preventDefault();
  }

  private handleChange(event: Event) {
    const props = this.props;
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;
    // The user just made an explicit choice; a stale indeterminate flag from
    // the caller no longer applies (indeterminate would otherwise be
    // re-applied to the native input in updated()).
    this.indeterminate = false;
    this.emit('wi-value-change', {
      name: props.name,
      value: props.value ?? (props.label || undefined),
      checked: input.checked,
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wi-checkbox': WiCheckbox;
  }
}
