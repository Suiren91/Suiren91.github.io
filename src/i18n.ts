export const locales = ['ja', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ja';

export const ui = {
  ja: {
    nav: { home: 'About', products: 'Products', articles: 'Articles', talks: 'Talks', resume: 'Resume' },
    skills: 'スキル',
    biography: '経歴',
    resume: '職務経歴書',
    contact: '連絡先',
    download: 'PDFをダウンロード',
    about: '自己紹介',
    tags: 'タグ',
    allPosts: 'すべての記事',
    slides: 'スライド',
    pdf: 'PDF',
    switchTo: 'English',
    toggleTheme: 'テーマを切り替え',
    rss: 'RSS',
  },
  en: {
    nav: { home: 'About', products: 'Products', articles: 'Articles', talks: 'Talks', resume: 'Resume' },
    skills: 'Skills',
    biography: 'Biography',
    resume: 'Resume',
    contact: 'Contact',
    download: 'Download PDF',
    about: 'About',
    tags: 'Tags',
    allPosts: 'All posts',
    slides: 'Slides',
    pdf: 'PDF',
    switchTo: '日本語',
    toggleTheme: 'Toggle theme',
    rss: 'RSS',
  },
} as const;

/** Value for the `[...lang]` route param: undefined puts the default locale at the root. */
export const langParam = (l: Locale) => (l === defaultLocale ? undefined : l);

/** Prefix a site path (e.g. "/articles/") with the locale. */
export const localePath = (l: Locale, p: string) => (l === defaultLocale ? p : `/${l}${p === '/' ? '/' : p}`);

export const otherLocale = (l: Locale): Locale => (l === 'ja' ? 'en' : 'ja');

export const localeStaticPaths = () => locales.map((locale) => ({ params: { lang: langParam(locale) }, props: { locale } }));

export const entryLocale = (e: { id: string }) => e.id.split('/')[0] as Locale;
export const entrySlug = (e: { id: string }) => e.id.split('/').slice(1).join('/');

export const formatDate = (d: Date, l: Locale) =>
  d.toLocaleDateString(l === 'ja' ? 'ja-JP' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
