import { bundledLanguagesInfo } from 'shiki';
import * as simpleIcons from 'simple-icons';

// Map every Shiki language id/alias (ts, py, sh, ...) to its canonical id and proper name (TypeScript, Python, Shell, ...).
const infos = new Map(bundledLanguagesInfo.flatMap((l) => [l.id, ...(l.aliases ?? [])].map((key) => [key, l])));

// Shiki language id -> simple-icons export name. Languages not listed here get the generic code icon.
const iconNames = {
  go: 'siGo', typescript: 'siTypescript', javascript: 'siJavascript', python: 'siPython', rust: 'siRust',
  html: 'siHtml5', css: 'siCss', markdown: 'siMarkdown', mdx: 'siMdx', shellscript: 'siGnubash', json: 'siJson',
  jsonc: 'siJson', yaml: 'siYaml', docker: 'siDocker', astro: 'siAstro', java: 'siOpenjdk', php: 'siPhp',
  ruby: 'siRuby', svelte: 'siSvelte', toml: 'siToml', sql: 'siPostgresql', kotlin: 'siKotlin', swift: 'siSwift',
  c: 'siC', cpp: 'siCplusplus', lua: 'siLua', vue: 'siVuedotjs', jsx: 'siReact', tsx: 'siReact',
  graphql: 'siGraphql', make: 'siMake', cmake: 'siCmake', zig: 'siZig', scss: 'siSass', sass: 'siSass', dart: 'siDart', elixir: 'siElixir',
  haskell: 'siHaskell', nix: 'siNixos', perl: 'siPerl', r: 'siR', scala: 'siScala', terraform: 'siTerraform',
};

// Explicit text fences. Note: Astro rewrites unknown languages (and bare fences) to 'plaintext' before transformers run.
const PLAIN = ['text', 'txt'];

const svg = (path) => ({
  type: 'element',
  tagName: 'svg',
  properties: { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true', class: 'code-icon' },
  children: [{ type: 'element', tagName: 'path', properties: { d: path }, children: [] }],
});

const el = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const stroke = (children) =>
  el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', class: 'code-icon' }, children);

// Copy button (icons from Lucide); the click handler lives in Base.astro and toggles data-copied.
const copyButton = () =>
  el('button', { type: 'button', class: 'code-copy', 'aria-label': 'Copy code', title: 'Copy' }, [
    el('span', { class: 'code-copy-icon' }, [stroke([
      el('rect', { width: 14, height: 14, x: 8, y: 8, rx: 2, ry: 2 }),
      el('path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }),
    ])]),
    el('span', { class: 'code-copied-icon' }, [stroke([el('path', { d: 'M20 6 9 17l-5-5' })])]),
  ]);

// Title-bar icons: brand logo from simple-icons, file icon for text/txt, generic </> icon for everything else (incl. unknown languages).
const codeIcon = () => stroke([el('path', { d: 'm18 16 4-4-4-4' }), el('path', { d: 'm6 8-4 4 4 4' }), el('path', { d: 'm14.5 4-5 16' })]);
const fileIcon = () => stroke([
  el('path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }),
  el('path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }),
  el('path', { d: 'M10 9H8' }),
  el('path', { d: 'M16 13H8' }),
  el('path', { d: 'M16 17H8' }),
]);
const titleIcon = (lang, id) => {
  if (PLAIN.includes(lang)) return fileIcon();
  const logo = simpleIcons[iconNames[id]];
  return logo ? svg(logo.path) : codeIcon();
};

/**
 * Shiki transformer: adds a title bar to each code block, with an icon and a label.
 * The label is the filename from ```lang title="main.go" if given, otherwise the proper language name
 * ("Text" for plain text).
 */
export const languageLabel = {
  pre(node) {
    const lang = this.options.lang;
    const info = infos.get(lang);
    const title = /\btitle=(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(this.options.meta?.__raw ?? '');
    const label = title
      ? (title[1] ?? title[2] ?? title[3])
      : PLAIN.includes(lang) ? 'Text' : lang === 'plaintext' ? 'Plain Text' : (info?.name ?? lang);
    node.properties['data-label'] = label;
    this.meta.titleBar = label ? { label, icon: titleIcon(lang, info?.id) } : null;
  },
  // The title bar is inserted from root(): children added in pre() are overwritten by Shiki afterwards.
  root(root) {
    const bar = this.meta.titleBar;
    const pre = root.children.find((c) => c.type === 'element' && c.tagName === 'pre');
    if (!pre) return;
    pre.children.unshift(copyButton());
    if (!bar) return;
    const { label, icon } = bar;
    pre.children.unshift({
      type: 'element',
      tagName: 'span',
      properties: { class: 'code-title' },
      children: [icon, { type: 'text', value: label }],
    });
  },
};
