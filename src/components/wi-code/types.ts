import type { WiCode } from './wi-code';

/** Public properties accepted by wi-code. */
export type WiCodeProps = Partial<Pick<WiCode, 'code' | 'language' | 'showLanguage' | 'highlight' | 'lineNumbers' | 'wrap' | 'bordered' | 'copyButton' | 'maxHeight' | 'heading' | 'description' | 'codeLabel' | 'theme'>>;
