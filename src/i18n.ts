export const locales = ['ja', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ja';

export const ui = {
  ja: {
    nav: { home: 'About', products: 'Products', articles: 'Articles', talks: 'Talks', resume: 'Resume', skills: 'Skills' },
    skills: 'スキル',
    skillsDetail: 'スキルの詳細',
    skillsPage: 'スキル',
    updated: '更新日',
    skillsOverview: 'スキル概要',
    skillsProficiency: '言語・フレームワークと熟練度',
    skillsAi: '生成AIについて',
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
    comments: 'コメント',
    commentsNote: 'コメントの表示・投稿には GitHub アカウントが必要です。ボタンを押すと giscus.app / GitHub に接続します。',
    loadComments: 'コメントを読み込む',
  },
  en: {
    nav: { home: 'About', products: 'Products', articles: 'Articles', talks: 'Talks', resume: 'Resume', skills: 'Skills' },
    skills: 'Skills',
    skillsDetail: 'Skill details',
    skillsPage: 'Skills',
    updated: 'Last updated',
    skillsOverview: 'Overview',
    skillsProficiency: 'Languages, frameworks and proficiency',
    skillsAi: 'Generative AI',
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
    comments: 'Comments',
    commentsNote: 'Posting requires a GitHub account. Clicking the button connects to giscus.app / GitHub.',
    loadComments: 'Load comments',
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

export const formatDate = (d: Date, _l?: Locale) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' });
