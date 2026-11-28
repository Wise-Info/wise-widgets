import type PrismType from 'prismjs';

const aliases: Record<string, string> = { html: 'markup', xml: 'markup', js: 'javascript', ts: 'typescript', shell: 'bash' };
const loaders: Record<string, () => Promise<unknown>> = {
  markup: () => import('prismjs/components/prism-markup.js'),
  css: () => import('prismjs/components/prism-css.js'),
  clike: () => import('prismjs/components/prism-clike.js'),
  javascript: () => import('prismjs/components/prism-javascript.js'),
  typescript: () => import('prismjs/components/prism-typescript.js'),
  json: () => import('prismjs/components/prism-json.js'),
  bash: () => import('prismjs/components/prism-bash.js'),
  jsx: () => import('prismjs/components/prism-jsx.js'),
  tsx: () => import('prismjs/components/prism-tsx.js'),
  markdown: () => import('prismjs/components/prism-markdown.js'),
};
const loaded = new Map<string, Promise<unknown>>();

async function loadLanguage(language: string): Promise<void> {
  if (language === 'javascript' || language === 'typescript') await loadLanguage('clike');
  if (language === 'typescript') await loadLanguage('javascript');
  if (language === 'jsx') { await loadLanguage('markup'); await loadLanguage('javascript'); }
  if (language === 'tsx') { await loadLanguage('jsx'); await loadLanguage('typescript'); }
  if (language === 'markdown') await loadLanguage('markup');
  let promise = loaded.get(language);
  if (!promise) {
    promise = loaders[language]();
    loaded.set(language, promise);
    promise.catch(() => loaded.delete(language));
  }
  await promise;
}

export async function highlightCode(code: string, language: string): Promise<string | undefined> {
  const name = aliases[language.toLowerCase()] ?? language.toLowerCase();
  if (!loaders[name]) return undefined;
  try {
    const module = await import('prismjs/components/prism-core.js');
    const prism = (module.default ?? module) as typeof PrismType;
    await loadLanguage(name);
    const grammar = prism.languages[name];
    return grammar ? prism.highlight(code, grammar, name) : undefined;
  } catch {
    return undefined;
  }
}
