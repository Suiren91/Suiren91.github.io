import type { Locale } from './i18n';
import type { IconName } from './components/SocialIcon.astro';

export const profile = {
  name: 'Suiren91',
  // Path under public/. Used for both the page avatar and the favicon.
  icon: '/icon.jpg',
  tagline: {
    ja: 'Software Engineer',
    en: 'Software Engineer',
  },
  about: {
    ja: ['Suiren91といいます．コンピュータやシステムが好物です．今はGoを勉強しています．','趣味は旅行，音楽，鉄道，哲学です．'],
    en: ['I\'m Suiren91. I love computers and systems, and I\'m currently learning Go.', 'My hobbies are travel, music, trains, and philosophy.'],
  },
  skills: [
    { group: { ja: '言語', en: 'Languages' }, items: ['Go', 'Java'] },
    { group: { ja: 'フレームワーク', en: 'Frameworks' }, items: ['Gin', 'Spring'] },
    { group: { ja: 'ツール', en: 'Tools' }, items: ['Git', 'Docker', 'Linux'] },
  ],
  // Newest first. `note` is optional.
  biography: [
    { period: '04.2026 - Present', title: { ja: '日本アイ・ビー・エムデジタルサービス株式会社', en: 'IBM Japan Digital Service' }, note: { ja: 'アプリケーション・スペシャリスト', en: 'Application Specialist' } },
    { period: '02.2026', title: { ja: 'ハックツハッカソン ヌーラボカップ出場', en: 'Participated in Hack\'z Hackathon Nulab Cup' }, note: { ja: 'バックエンド(Go)担当．制作物は[こちら](https://topaz.dev/projects/eefaa55e0034dbd7716e)', en: 'Backend (Go). See the project [here](https://topaz.dev/projects/eefaa55e0034dbd7716e).' } },
    { period: '12.2025', title: { ja: 'ハックツハッカソン プテラカップ出場', en: 'Participated in Hack\'z Hackathon Ptera Cup' }, note: { ja: 'バックエンド(Java)担当．制作物は[こちら](https://topaz.dev/projects/25d00c5fb3c16d590d84)', en: 'Backend (Java). See the project [here](https://topaz.dev/projects/25d00c5fb3c16d590d84).' } },
    { period: '09.2025', title: { ja: 'ハックツハッカソン イクチオカップ出場', en: 'Participated in Hack\'z Hackathon Ichthyo Cup' }, note: { ja: 'フロントエンド担当．制作物は[こちら](https://topaz.dev/projects/dccaf2c967726f346261)', en: 'Frontend. See the project [here](https://topaz.dev/projects/dccaf2c967726f346261).' } },
    { period: '04.2021 - 03.2026', title: { ja: '北九州工業高等専門学校', en: 'National Institute of Technology, Kitakyushu College' } },
  ],
  links: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/Suiren91' },
    { label: 'X', icon: 'x', href: 'https://x.com/Suiren91' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/%E8%93%AE%E6%96%97-%E5%9C%8B%E5%BB%A3-0b7a1633b/' },
    { label: 'Email', icon: 'mail', href: 'mailto:contact@suiren91.dev' },
  ],
} satisfies {
  name: string;
  icon: string;
  tagline: Record<Locale, string>;
  about: Record<Locale, string[]>;
  skills: { group: Record<Locale, string>; items: string[] }[];
  biography: { period: string; title: Record<Locale, string>; note?: Record<Locale, string> }[];
  links: { label: string; icon: IconName; href: string }[];
};
