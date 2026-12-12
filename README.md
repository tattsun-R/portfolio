# T.H Portfolio

公開URL: https://portfolio-two-wine-c12jnguq6d.vercel.app/

転職活動用のポートフォリオサイトです。Next.js(App Router)+ TypeScript + Tailwind CSS + Lucide で作った静的サイトで、データベースや認証は使っていません。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## 掲載内容の更新方法

文章・実績・スキルはすべて `src/content/` にあります。画面のコードを触らずに更新できます。

| 更新したい内容 | 編集するファイル |
| --- | --- |
| 名前・自己紹介・経歴・リンク | `src/content/profile.ts` |
| 得意分野 | `src/content/strengths.ts` |
| 実績カード・業務改善の成果 | `src/content/works.ts` |
| 技術スキル | `src/content/skills.ts` |
| 取り組み方 | `src/content/approach.ts` |
| サイト名・ナビゲーション | `src/content/site.ts` |
| 配色 | `src/app/globals.css` の `@theme` |

### 掲載ルール

- 実績・スキルには必ず `kind`(`work` 実務 / `personal` 個人開発 / `learning` 学習)を付ける。型で必須にしているので、付け忘れるとビルドが失敗する
- 経験期間(`period`)は確認できたものだけ書く。推測で年数を入れない
- 未実装の機能は `status` に「今後の予定」として書き、実装済みと書かない
- 仮の文章・画像には `placeholder: true` を付ける。画面に「仮」と表示される。公開前に `grep -rn "placeholder: true" src/content` で残っていないか確認する
- 会社名・顧客名・APIキーなどは書かない

## ディレクトリ構成

```
src/
  app/            ページ(URLと1対1)
  components/
    layout/       ヘッダー・フッター
    sections/     トップページの各セクション
    ui/           共通部品(セクション枠・区分ラベル・アイコン等)
  content/        掲載データ
  types/          掲載データの型
public/images/    スクリーンショット・構成図
```

## 公開(Vercel)

1. [Vercel](https://vercel.com/new) に GitHub アカウントでログインし、「Import Git Repository」で `tattsun-R/portfolio` を選ぶ
2. Framework Preset が「Next.js」になっていることを確認し、設定は変えずに「Deploy」
3. 以降は `main` に push するたびに自動で再公開される

環境変数・データベースは使っていないため、追加の設定は不要です。

## CI

`main` への push とプルリクエスト、および毎週月曜の定期実行で、GitHub Actions が依存パッケージの脆弱性検査(`npm audit`)・lint・型チェック・仮素材の残りチェック・ビルドを実行します(`.github/workflows/ci.yml`)。依存パッケージの更新は Dependabot が PR を作ります(`.github/dependabot.yml`)。セキュリティ対応の記録と依存管理の方針は [SECURITY_HANDOFF.md](./SECURITY_HANDOFF.md) を参照してください。
