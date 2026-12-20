# あなたの本命診断

競馬の趣味趣向診断サイト。質問に答えると、そのレースの出走馬から「あなたに合った馬」が選ばれる。第1弾は有馬記念2026（2026-12-27 中山芝2500m）。

## 技術
Next.js (App Router) + TypeScript + Tailwind CSS v4。Vercelデプロイ前提。DB・外部書き込みなし（全て静的生成）。

## コマンド
- `npm run dev` 開発サーバー
- `npm run build` 本番ビルド（PR前に必ず通すこと）

## 構成
- `src/data/races/<race-id>.ts` レースデータ（馬・質問・重み）
- `src/lib/races.ts` レース一覧の登録
- `src/lib/scoring.ts` 採点ロジック（派生タグ・同点処理・理由文）
- `src/app/[raceId]/quiz` 診断 / `src/app/[raceId]/result/[horseId]` 結果＋OGP画像
- 環境変数 `NEXT_PUBLIC_SITE_URL`（任意）: OGP・シェアURLの基点。未設定時はVercelの本番URLを使用

## データ追加手順
- 新レース: `src/data/races/arima-2026.ts` を複製して `horses` / `questions` を書き換え、`src/lib/races.ts` に1行追加。
- 出走馬の更新（例: 12/24確定）: `horses` を差し替える。`popularity`（予想人気）から人気帯タグ(fav/pop/mid/long)は自動算出。脚質・父系・騎手区分・テーマは `tags` に書く。
- 質問の重み: 各選択肢の `rules`（`any` のタグのいずれかに一致で `points` 加点）。`pick: "best"` は一致ルールの最大値のみ採用。`reason` が結果の理由文になる。
- 馬の写真・公式ロゴなど権利物は使わない（色・文字で表現）。
