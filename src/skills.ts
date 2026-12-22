import type { Locale } from './i18n';

type L10n = Record<Locale, string>;

/** Last updated date (YYYY-MM-DD). Edit this when you update the page. */
export const updated = '2026-12-22';

/** Overview: what I can do. */
export const overview: Record<Locale, string[]> = {
  ja: [
    '個人開発(ハッカソン)でも業務でも，今まで要件定義から設計，開発，リリースまで一貫して関わってきました．GoやJavaでレイヤードアーキテクチャのREST APIアプリケーションを開発することができます．',
  ],
  en: [
    'Both in personal projects (hackathons) and at work, I have been involved end to end, from requirements definition through design and development to release. I can build layered-architecture REST API applications in Go and Java.',
  ],
};

/**
 * Proficiency scale (level: 1-5).
 */
export const levels: Record<number, L10n> = {
  1: { ja: '知っている，触れたことがある', en: 'Know it / have tried it' },
  2: { ja: 'ある程度1人で使える', en: 'Can use it on my own to a fair extent' },
  3: { ja: '深い専門知識がある', en: 'Deep expertise' },
};

export const proficiency: {
  group: L10n;
  items: { name: string; level: 1 | 2 | 3 | 4 | 5; note?: L10n }[];
}[] = [
  {
    group: { ja: '言語', en: 'Languages' },
    items: [
      { name: 'Go', level: 2 },
      { name: 'Java', level: 2 },
    ],
  },
  {
    group: { ja: 'フレームワーク', en: 'Frameworks' },
    items: [
      { name: 'Gin', level: 2 },
      { name: 'Spring', level: 1 },
    ],
  },
  {
    group: { ja: 'ツール', en: 'Tools' },
    items: [
      { name: 'Git', level: 2 },
      { name: 'Docker', level: 1 },
      { name: 'Linux', level: 2 },
    ],
  },
];

/** Thoughts on generative AI.*/
export const aiView: { heading: L10n; body: L10n[] }[] = [
  {
    heading: { ja: '考え方', en: 'How I think about it' },
    body: [{ ja: `現時点では，生成AIは抽象化のレイヤーを上げ，プログラミングやソフトウェアエンジニアリングを楽にしてくれる存在だと捉えています．生成AIを適切に活用すれば，開発のスピードや品質を大きく上げることができるはずです．

ただし，生成AIに全てを任せられるとは考えていません．
生成AIはコンテキストが小さく，人間に比べて局所的な解決で済ませがちな点，また，人間の要求を理解し，価値のある問題解決ができるとは限らない点が現状の課題です．

効率化すべきところは効率化しつつ，理解と意思決定を手放さないことを心がけています．
(ただし，この考えはAGIやSIが誕生した頃には変わっているかもしれません)
`, en: `At present, I see generative AI as something that raises the level of abstraction and makes programming and software engineering easier. Used well, it should greatly improve both the speed and the quality of development.

That said, I don't believe everything can be left to it.
Its current weaknesses are that its context is small, so it tends to settle for local fixes compared with a human, and that it doesn't always understand what people actually want or solve problems in a way that creates value.

I try to automate what should be made efficient, while never giving up understanding and decision-making.
(That said, this view may change by the time AGI or ASI arrives.)
` }],
  },
  {
    heading: { ja: '使い方', en: 'How I use it' },
    body: [{ ja: `業務内ではセキュリティやライセンスの影響で，現在生成AIを利用できていません．

個人開発では，Claude codeなどコーディングエージェントにコードを生成させ，手動でレビューしマージした経験はあります．
ハーネスエンジニアリングやAIDDなどは実践経験はありませんが，キャッチアップ予定です．`, en: `At work, I currently can't use generative AI because of security and licensing constraints.

In personal projects, I have had coding agents such as Claude Code generate code, then reviewed and merged it by hand.
I have no hands-on experience with harness engineering or AI-driven development (AIDD) yet, but I plan to catch up.` }],
  },
];
