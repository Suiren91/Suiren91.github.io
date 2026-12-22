# サイト構成

## ページ一覧

| ページ | 日本語 | 英語 | 中身 |
| :-- | :-- | :-- | :-- |
| About(トップ) | `/` | `/en/` | 名前、アイコン、タグライン、自己紹介、スキル、経歴、連絡先(文字リンク) |
| Skills | `/skills/` | `/en/skills/` | スキル概要、言語・FWの熟練度(5段階のドット)、生成AIへの考え方。中身は `src/skills.ts` |
| Products | `/products/` | `/en/products/` | 一覧のみ。項目クリックで repo(なければ url)へ直接飛ぶ(新しいタブ)。**詳細ページは無い** |
| Articles | `/articles/` | `/en/articles/` | 一覧 + 詳細 `/articles/<slug>/` + タグ別 `/articles/tags/<tag>/` |
| Talks | `/talks/` | `/en/talks/` | 一覧 + 詳細 `/talks/<slug>/`(スライドのリンク / PDF / 埋め込み) |
| Resume | `/resume/` | `/en/resume/` | 職務経歴書 PDF(日本語版・英語版)のダウンロードリンク |
| RSS | `/rss.xml` | `/en/rss.xml` | Articles のフィード |
| その他 | | | `/sitemap-index.xml`、`/robots.txt`、`/og.png` |

ヘッダーのメニューは **日英どちらでも英語表記**: `About / Skills / Products / Articles / Talks / Resume`(`src/i18n.ts` の `nav`)。

## ヘッダー / フッター

- 左: メニュー。右: 連絡先アイコン(GitHub / X / LinkedIn / Email)| 縦線 | 設定(言語切替=地球儀、テーマ切替=半月)。
- 連絡先アイコンは枠なし。設定側も枠なし。縦線で区別している。
- **幅 560px 以下**(スマホ): ヘッダーは1段のまま、連絡先アイコンはヘッダーから消えてフッター(コピーライトの上)に移る。メニュー文字・余白・設定アイコンも小さくなる。
- トップの「連絡先」セクションは、ヘッダーと同じリンクを文字で表示(`profile.links` を共用)。

## ルーティング(重要)

全ページが `src/pages/[...lang]/` 配下にある。`[...lang]` は rest パラメータで、日本語は `lang = undefined`(ルート直下)、英語は `lang = 'en'`。

- 各ページは `export const getStaticPaths = localeStaticPaths;`(`src/i18n.ts`)で日英の2パスを生成し、`Astro.props.locale` を受け取る。
- Astro 組み込みの `i18n` 設定は **使っていない**(`astro.config.mjs` に無い)。パス生成は `localePath(locale, '/foo/')` で自前。
- コンテンツの ID は `<locale>/<slug>`(例 `ja/hello-world`)。`entryLocale()` / `entrySlug()` で分解する。
- 言語切替(`Base.astro`): `altPath` が渡されればそのパスの別言語版へ、無ければ `path` の最初のセグメント(セクションの一覧)へ飛ぶ。詳細ページは翻訳が存在するときだけ `altPath` を渡す。
- 一覧・Resume・トップは `altPath` を渡していて、`hreflang`(ja / en / x-default=日本語)が出る。

## ファイルマップ

```
astro.config.mjs        site=https://suiren91.dev、sitemap、Shiki(ライト/ダーク2テーマ + languageLabel)
public/                 CNAME / robots.txt / icon.jpg(アバター+favicon, 256px) / og.png(1200x630)
src/
  profile.ts            名前・アイコンパス・タグライン・自己紹介・スキル・経歴・連絡先(日英)
  skills.ts             Skills ページの中身(概要・熟練度・生成AIの考え方)
  resume.ts             職務経歴書 PDF の一覧(href が空ならグレーアウト)
  i18n.ts               ロケール定義、UI文言、localePath / langParam / entryLocale / entrySlug / formatDate
  inline.ts             inlineLinks(): [表示](https://...) を <a> に変換(HTMLはエスケープ)
  shiki-language.mjs    Shiki transformer。コードブロックに data-label(正式な言語名)を付ける
  content.config.ts     コレクション定義(articles / products / talks)
  content/<col>/<ja|en>/*.md
  layouts/Base.astro    <head>(OG・hreflang・RSS)、ヘッダー、フッター、テーマ切替スクリプト
  components/
    Home.astro          トップの中身(日英共通)
    EntryList.astro     一覧の1項目(日付・タグ・説明)。entry.href があればそこへ直接リンク
    SocialIcon.astro    SVG アイコン(github / x / linkedin / mail)
  pages/[...lang]/      index / products / articles / talks / resume / rss.xml.ts
  styles/global.css     スタイル全部(1ファイル)
.github/workflows/deploy.yaml   main への push で build → GitHub Pages
```

## コンテンツの書き方

`src/content/<collection>/<ja|en>/<slug>.md`。日英で同じ slug にすると言語切替が対応ページへ飛ぶ。`draft: true` で非表示(一覧・詳細・タグ・RSS すべて)。

| コレクション | frontmatter |
| :-- | :-- |
| articles | `title` `description` `date` `tags[]` `draft` |
| products | `title` `description` `tags[]` `url?` `repo?` `draft`(**date は無い**。本文は表示されない) |
| talks | `title` `description` `event` `date` `slides?` `pdf?` `embed?` `draft` |

- products の並びはタイトル順(日付が無いため)。
- talks の `slides`(外部リンク)・`pdf`(`public/` 配下のパス)・`embed`(iframe)は併用可。
- 自己紹介・経歴の文章では `[表示](https://...)` でリンクを書ける。自己紹介の文字列内の `\n` は改行になる(`.about { white-space: pre-line }`)。
- `profile.ts` の文字列は **すべてシングルクォート**。`'` を含む場合は `\'` でエスケープ(例: `'Hack\'z'`)。

## コードブロック(Articles)

ターミナル風: 上端に細いバー(言語の正式名を中央表示、`ts`→TypeScript、`py`→Python、`sh`→Shell など。言語指定なしはバーごと非表示)、左に行番号、長い行は `<code>` 内で横スクロール。ライト/ダーク追従。言語IDは Shiki の小文字(`TypeScript` と大文字で書くとハイライトが外れる)。
