import { bundledLanguagesInfo } from 'shiki';

// Map every Shiki language id/alias (ts, py, sh, ...) to its proper name (TypeScript, Python, Shell, ...).
const names = new Map(bundledLanguagesInfo.flatMap((l) => [l.id, ...(l.aliases ?? [])].map((key) => [key, l.name])));

/** Shiki transformer: tags each code block with its proper language name (empty for plain text). */
export const languageLabel = {
  pre(node) {
    const lang = this.options.lang;
    node.properties['data-label'] = ['text', 'plaintext', 'txt'].includes(lang) ? '' : (names.get(lang) ?? lang);
  },
};
