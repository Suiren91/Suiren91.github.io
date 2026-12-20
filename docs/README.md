# docs

suiren91.dev(個人ポートフォリオ)を今後触るときのためのメモ。2026-11-07 時点。

| ファイル | 内容 |
| :-- | :-- |
| [site-structure.md](site-structure.md) | ページ構成、ルーティング、ファイル配置、データの流れ |
| [decisions.md](decisions.md) | これまでの作業の経緯と、決めたこと・その理由・ハマりどころ |
| [todo.md](todo.md) | 未対応・差し替えが必要なもの |

## 30秒でわかる全体像

- **技術**: Astro 7(静的出力)/ Node >= 22.23.4 / npm。GitHub Pages にカスタムドメイン `suiren91.dev` で公開(`main` への push で `.github/workflows/deploy.yaml` がデプロイ)。
- **言語**: 日本語がデフォルト(`/`)、英語は `/en/` 以下。
- **ページ**: About(トップ)/ Products / Articles / Talks / Resume。
- **デザイン**: ミニマル。ライト/ダーク両対応。フォントは Noto Sans + Noto Sans JP(セルフホスト)。
- **書き換える場所**: プロフィールは `src/profile.ts`、職務経歴書は `src/resume.ts`、記事類は `src/content/`。
- **確認方法**: `npm run build` が通ること。見た目はヘッドレス Chromium でスクリーンショットを撮って確認してきた(後述)。
- リポジトリはまだ1コミットもない(`git log` が空)。
