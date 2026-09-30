/**
 * `wi-*` CustomEvents the demo event log listens for.
 *
 * There is no generic "listen to every event" API on the web platform, so the
 * log subscribes to a known list of event names. When a component starts
 * dispatching a new `wi-*` event, add its name here (one line) and every demo
 * on every page picks it up.
 *
 * Currently dispatched by the library: `wi-button-click`, `wi-value-change`.
 * The rest follow the same naming convention and are listed so upcoming
 * components log without another change here.
 */
export const WI_EVENT_TYPES = [
  'wi-button-click',
  'wi-value-change',
  'wi-change',
  'wi-input',
  'wi-click',
  'wi-select',
  'wi-submit',
  'wi-open',
  'wi-close',
] as const;

export type WiEventType = (typeof WI_EVENT_TYPES)[number];

/** `event.detail` as a single-line JSON string, or `<unserializable>`. */
export function formatEventDetail(detail: unknown): string {
  if (detail === undefined) return 'undefined';
  try {
    return JSON.stringify(detail);
  } catch {
    return '<unserializable>';
  }
}
