<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 開発ルール(セキュリティ・依存パッケージ)

上の Next.js のブロックは `next dev` が自動で書き換えるため、このプロジェクト独自のルールはここに書く。監査の記録と依存管理の詳しい方針は [SECURITY_HANDOFF.md](./SECURITY_HANDOFF.md)、掲載データのルールは [README.md](./README.md) の「掲載ルール」を参照。

- 依存パッケージを更新するときは、変更履歴で互換性を確認する。メジャー更新は別の作業として扱う
- `package.json` と `package-lock.json` を常に一致させる。ロックファイルは手で編集せず npm に生成させ、両方を同じコミットに含める
- 変更後は `npm run lint`・`npm run typecheck`・`npm run build`・`npm audit --audit-level=high` を実行し、すべて通ることを確認する
- 脆弱性の警告を無効化・除外・無視して解決扱いにしない(`npm audit fix --force` も使わない)
- APIキー・トークン・パスワード・`.env` の中身を GitHub に公開しない
- 既存の画面・リンク・掲載内容を維持したまま修正する
- メジャー更新・デプロイ設定の変更・履歴の書き換え・main への直接 push など影響の大きい変更は、実施前に確認を取る
