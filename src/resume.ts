import type { Locale } from './i18n';

// PDFs live under public/ (e.g. public/cv_jp.pdf). Both are shown on every locale.
// Leave `href` empty while a PDF isn't ready: the entry is shown grayed out and not clickable.
export const resumes: { label: Record<Locale, string>; href?: string }[] = [
  { label: { ja: '日本語', en: 'Japanese' }, href: '/cv_jp.pdf' },
  { label: { ja: 'English', en: 'English' }, href: '' },
];
