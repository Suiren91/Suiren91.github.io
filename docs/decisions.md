# 経緯と決定事項

## 最初に決めた要件

- Astro で作り、GitHub Pages にホスト。**独自ドメイン `suiren91.dev`**(当初はユーザーサイトの予定だったが変更)。
- ページ構成: 1ページにプロフィール・スキル・連絡先をまとめ、製品 / ブログ(後に Articles に改名)/ 登壇資料は別ページ。
- デザインはミニマル。日本語・英語の2言語。ブログにはタグ・RSS・シンタックスハイライト。ダークモード対応。登壇資料は外部リンクでも PDF でも載せられるように。

## 作業の流れ(時系列の要約)

1. `npm create astro` の minimal テンプレで雛形 → コンテンツコレクション、i18n(`[...lang]`)、RSS、sitemap、Shiki 2テーマ、デプロイ用 Actions、`CNAME`。
2. トップ: 名前とタグラインの間にアイコン、メニューは日英とも英語表記(Home → About)。
3. 連絡先を文字リンクのセクションからヘッダー右上のアイコンへ(後でトップにも文字リンクで復活)。枠を外し、設定(言語・テーマ)との区別は縦線に。言語切替は「English」の文字から地球儀アイコンへ。
4. favicon をアイコンと同じ画像に統一(`profile.icon`)。
5. スマホ対応: 2段 → 最終的に1段(連絡先をフッターへ移動)。
6. コードブロック: 言語名ラベル → アイコン → 名前に戻して中央配置 → ターミナル風(バー + 行番号)。3つの丸ボタンは入れて外した。
7. セクション追加: Biography(年表形式)、Contact。Resume はトップ内セクションから独立ページ(Talks の隣のタブ)へ。PDF 未用意の英語版はグレーアウト。
8. Blog → **Articles** に改名(メニュー・ページ名・URL・コレクション名すべて)。
9. サンプル記事はすべて `draft: true`。products から date を削除、products の詳細ページを廃止(一覧から直接 repo へ)。「まだありません」の文言も削除。
10. フォントを Noto Sans / Noto Sans JP(`@fontsource-variable`、セルフホスト)へ。
11. 仕上げ: アイコン画像の縮小(768px→256px, EXIF除去)、README、`.gitignore` 整理、`robots.txt`、OG 画像、hreflang。

## 設計上の判断と理由

- **自前の i18n**: Astro 組み込みの i18n ルーティングを使わず `[...lang]` rest ルートにした。日本語をルート直下に置き、全ページを1つのコードで日英生成できるため。
- **メニューは英語固定**: 要望による。ページ内の見出し(自己紹介/スキル/経歴/連絡先/職務経歴書)は日英で切り替わる。
- **products に詳細ページ無し**: 一覧がそのまま外部リンク。`repo ?? url` の順で飛ぶ。両方ある製品でも repo だけにリンクする。
- **フォントのセルフホスト**: 外部(Google Fonts)へのリクエストを避けるため。日本語は unicode-range 分割済みなので、ブラウザは使う文字のぶんだけ取得する(`dist` が大きく見えるのは分割ファイルの数のせい)。
- **LinkedIn アイコンは手描き**: `simple-icons` v16 に LinkedIn が含まれない。GitHub / X のパスは `simple-icons`(devDependency)から取得、Email は線画。
- **コードブロックの `pre` は `overflow: visible !important`、スクロールは `code` 側**: `pre` をスクロールコンテナにすると、絶対配置の飾り(旧アイコン)で意図しない横スクロールバーが出たため。Shiki が `pre` にインラインで `overflow-x: auto` を付けるので `!important` が要る。
- **Shiki のダーク対応**: `defaultColor: false` + CSS 変数(`--shiki-light` / `--shiki-dark`)で、`data-theme` と `prefers-color-scheme` の両方に追従させている(`global.css` 末尾付近)。
- **テーマ切替**: `<html data-theme>` + `localStorage('theme')`。未設定なら OS 設定に従う。`<head>` のインラインスクリプトで初回描画前に適用。
- **OG 画像**: `public/og.png` は仮デザイン(アイコン + 名前 + タグライン + ドメイン)。Python の Pillow で生成した。差し替えるなら同サイズで上書き。
- **アイコン画像**: `icon.jpg` はアバターと favicon 兼用。元画像(768px)はリポジトリに入っていない。

## 作業環境でのハマりどころ

- **Astro 7**: コンテンツ定義は `import { glob } from 'astro/loaders'` / `import { z } from 'astro/zod'`。`AGENTS.md` の指示どおり dev サーバーは `astro dev --background` で起動する(`astro dev stop|status|logs`)。
- **見た目の確認**: ブラウザ拡張(claude-in-chrome)は繋がらないことがある。そのときはヘッドレス Chromium で撮る:
  `chromium --headless=new --no-sandbox --disable-gpu --user-data-dir=<tmpdir> --window-size=390,900 --screenshot=out.png http://localhost:4399/`
  (`npm run build` 後に `npx astro preview --port 4399` を起動しておく。ヘッドレスのウィンドウ幅にはスクロールバー分(約15px)が含まれるので、実機よりわずかに狭く見える)
- **`pkill -f "astro preview"` を Claude Code のシェルから実行すると、そのシェル自体も終了する**(コマンド文字列がパターンに一致するため)。プレビューは自分の端末で止めるか、PID を控えて `kill` する。
- 確認用に一時的な記事を作った場合は消し忘れに注意(過去に `zz-test.md` を作って削除した)。
- `profile.ts` / `resume.ts` / `Home.astro` などはユーザーが直接編集することがある。編集前に現在の内容を読み直すこと。
