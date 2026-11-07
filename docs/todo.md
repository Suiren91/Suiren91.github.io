# 未対応・差し替えが必要なもの

## 公開前に必須

- [ ] **職務経歴書 PDF を用意**: `public/` に置き、`src/resume.ts` の `href` にパスを入れる(今は日英とも空 = グレーアウト)。個人情報を含むので、リポジトリを公開するかどうかも含めて内容を確認する。
- [ ] **GitHub 側の設定**: リポジトリ作成 → push(`main`)、Settings → Pages の Source を「GitHub Actions」、Custom domain に `suiren91.dev`、DNS(apex に GitHub Pages の A レコード 185.199.108〜111.153)。
- [ ] **サンプル記事の整理**: `articles/hello-world`、`products/sample-app`、`talks/sample-talk`(日英)はすべて `draft: true`。実際の記事を書くときにコピーして使うか、不要なら削除。

## 内容の確認・差し替え

- [ ] `profile.ts` のタグライン(今は `Software Engineer`)、自己紹介、スキルの最終確認。
- [ ] `products/*/dotfiles.md`: 日本語・英語の `description` を確認(英語は `My configuration files.`)。
- [ ] `public/og.png` は仮デザイン。好みの画像があれば 1200×630 で差し替え。
- [ ] `public/icon.jpg`(アバター + favicon)。差し替えるときは正方形で 256px 程度、メタデータ(EXIF)を除いておく。

## あると良いもの(未着手)

- [ ] 404 ページ(`src/pages/404.astro`)。GitHub Pages は `404.html` があればそれを使う。
- [ ] 記事が 0 件のあいだ、フッターの RSS リンクを隠す(今は中身が空のフィードへ飛ぶ)。
- [ ] Articles / Talks が空のあいだは見出しだけのページになる。
- [ ] コードブロックのコピーボタン(参考サイトにはあるが、要望が無いので未実装)。
- [ ] products で `repo` と `url` の両方を出したいか(今は repo だけにリンク)。
