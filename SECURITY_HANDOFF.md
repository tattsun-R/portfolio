# セキュリティ対応の引き継ぎ

2026-12-12 に実施したセキュリティ監査の結果と、今後の依存パッケージ管理の方針をまとめます。日々の開発ルールは [AGENTS.md](./AGENTS.md) の「開発ルール(セキュリティ・依存パッケージ)」にあります。

## 監査の結果

修正が必要な脆弱性は見つかりませんでした。見つかったのは、依存パッケージの脆弱性に気づく仕組みがない、という運用上の問題だけです。

| 観点 | 結果 |
| --- | --- |
| 依存パッケージ(直接・間接) | `npm audit` で 0 件 |
| ソースコード | `dangerouslySetInnerHTML`・`eval`・API Route・Server Action・環境変数の参照はなし。外部リンク(`target="_blank"`)はすべて `rel="noopener noreferrer"` 付き |
| 機密情報 | 全ブランチ・全コミット履歴で、APIキー・トークン・秘密鍵・パスワードは検出されず |
| GitHub の設定 | Secret Scanning とプッシュ保護は有効。Dependabot alerts と Dependabot security updates は無効だった |

問題の原因:Dependabot alerts が無効で、CI にも依存の脆弱性検査がなかったため、新しい脆弱性が公開されても気づけない状態でした。

## 変更したファイル

依存パッケージとアプリのコードは変更していません。

| ファイル | 内容 | 理由 |
| --- | --- | --- |
| `.github/dependabot.yml`(新規) | npm は毎週、GitHub Actions は毎月、更新を確認する。next / react 系は1つのPRにまとめ、メジャー更新は除外する | 依存の更新漏れを防ぐ。next と eslint-config-next・react と react-dom は版を揃える必要がある |
| `.github/workflows/ci.yml` | `npm audit --audit-level=high` を追加。毎週月曜 09:29(JST)の定期実行を追加。`permissions: contents: read` を追加 | High 以上の脆弱性を含む依存が入ったら CI を失敗させる。コードを変えていない時期でも新しい脆弱性に気づける。ワークフローの権限を最小にする |
| `SECURITY_HANDOFF.md`(新規)、`AGENTS.md`、`CLAUDE.md`(新規)、`README.md` | この引き継ぎと開発ルール | 対応内容を今後の開発に引き継ぐ |

## テスト

PR #1 の GitHub Actions で次を実行し、すべて成功しました。Vercel のプレビューデプロイも成功しています。

- `npm ci`(package.json と package-lock.json の整合性確認を兼ねる)
- `npm audit --audit-level=high`(found 0 vulnerabilities)
- `npm run lint`
- `npm run typecheck`
- 仮素材(`placeholder: true`)の残りチェック
- `npm run build`

## Dependabot の設定状況

| 項目 | 状態 | 設定場所 |
| --- | --- | --- |
| Dependabot version updates | `.github/dependabot.yml` で有効 | このリポジトリ |
| Dependabot alerts | **リポジトリの設定で有効化が必要** | Settings → Code security |
| Dependabot security updates | **リポジトリの設定で有効化が必要** | Settings → Code security |
| Secret Scanning / プッシュ保護 | 有効 | Settings → Code security |
| Code scanning(CodeQL) | 未設定。公開リポジトリなら無料で使える | Settings → Code security → CodeQL analysis |

`dependabot.yml` の「メジャー更新を除外」は通常の版更新だけに効きます。Dependabot security updates を有効にすれば、脆弱性の修正に必要な更新は、メジャー更新でも PR が作られます。

## 今後の依存パッケージ管理の方針

- Dependabot の PR は、CI(lint・型チェック・ビルド・`npm audit`)と Vercel のプレビューを確認してからマージする
- パッチ・マイナー更新はまとめて取り込んでよい。メジャー更新(Next.js・React・Tailwind CSS など)は変更履歴と移行ガイドを読み、別の PR で計画的に行う
- `npm audit fix --force` は使わない。メジャー更新が混ざり、互換性が壊れることがある
- 間接依存に脆弱性があるときは、`npm explain <パッケージ名>` で経路を確かめ、まず直接依存の更新で解消できるかを調べる。`overrides` は最後の手段とし、使った場合は理由をここに記録する
- 毎週の定期 CI が失敗したら、`npm audit` の結果を確認して対応する

## 今後の開発で注意すること

- 環境変数を使う機能を追加するときは、`NEXT_PUBLIC_` で始まる変数がブラウザに公開されることに注意する。秘密の値には付けない
- フォーム・API Route・Server Action を追加すると、入力値の検証・CSRF・レート制限が必要になる。今は静的サイトなので該当しない
- 外部リンクを追加するときは `rel="noopener noreferrer"` を付ける
- HTML を文字列で差し込む処理(`dangerouslySetInnerHTML`)は使わない
- 掲載データ(`src/content/`)に会社名・顧客名・APIキーを書かない(README の掲載ルールと同じ)
