import type { Metric, WorkSummary } from "@/types/content";

/**
 * 制作・業務実績の一覧(トップページのカード)
 * kind で実務/個人開発を必ず区別する。未実装の機能は status に書き、実装済みと表現しない。
 */
export const works: WorkSummary[] = [
  {
    slug: "business-systems",
    title: "業務システム開発・データ連携・業務自動化",
    kind: "work",
    summary:
      "VB.NETによる業務システムの移行、EDIのデータ連携、GASによる勤務データ管理の仕組みづくり、VBA・RPA・バッチによる定型業務の自動化。",
    tags: ["VB.NET", "ASP.NET", "EDI", "GAS", "VBA", "RPA", "バッチ"],
    href: "/works/business-systems",
  },
  {
    slug: "ec-warehouse",
    title: "ライブグッズのアーカイブ・EC・倉庫管理システム(仮称 Goods Archive)",
    kind: "personal",
    summary:
      "グッズのアーカイブ公開、譲渡の受付、ECでの販売、倉庫の入出庫・棚卸を、1つの在庫データで扱う業務システム。要件定義・設計書の作成から始め、段階的に開発しています。",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "GitHub Actions"],
    href: "/works/ec-warehouse",
    status: "アーカイブ・倉庫管理・譲渡受付・EC(テスト決済)まで実装済み。店頭POS・買取は今後の予定です。",
  },
  {
    slug: "ai-monthly-report",
    title: "AI月次報告書作成システム",
    kind: "personal",
    summary:
      "既存のExcel様式を変えずに月次報告書を作成するシステム。AIは列の意味の推定と分析コメントの文章だけを担当し、集計・比較・Excelへの書き込みはプログラムが行います。",
    tags: ["Nuxt3", "Node.js", "TypeScript", "PostgreSQL", "Claude API", "Docker", "GitHub Actions"],
    links: [{ label: "GitHub", href: "https://github.com/tattsun-R/ai-monthly-report-assistant" }],
    status: "デプロイ設定(Render・Vercel)まで作成済みです。",
  },
];

/** 業務改善の成果(数値は本人申告の実績) */
export const metrics: Metric[] = [
  { label: "データ作成作業", before: "1か月以上", after: "1分", method: "VBA" },
  { label: "定型業務(4人分)", before: "月2時間×4人", after: "10分×4人", method: "RPA" },
  { label: "毎日のお弁当注文", before: "10分", after: "0分(自動)", method: "RPA・バッチ" },
  { label: "勤務実績の提出", before: "1時間", after: "0分(自動)", method: "RPA・バッチ" },
];
