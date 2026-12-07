import type { Strength } from "@/types/content";

/** 得意分野。evidence には実際の経験だけを書く */
export const strengths: Strength[] = [
  {
    title: "業務改善・自動化",
    icon: "repeat",
    description:
      "現場へのヒアリングで手作業の負担を洗い出し、VBA・RPA・バッチ・GASのうち、その業務に合った手段で自動化します。",
    evidence: [
      "VBA:1か月以上かかっていたデータ作成作業を1分に短縮",
      "RPA:月2時間×4人の業務を10分×4人に短縮",
      "毎日のお弁当注文・勤務実績の提出を自動化",
    ],
  },
  {
    title: "EDI・データ連携",
    icon: "database",
    description:
      "企業間のデータ連携で、インタフェースのマッピング、設計書の修正、連携テストを担当しています。エラー時はデータベース上のデータを確認して原因を調べます。",
    evidence: [
      "EDIの運用(エラー・問い合わせ対応)を1年3か月担当",
      "新規の企業間データ連携の構築に参加",
    ],
  },
  {
    title: "生成AIを活用した開発",
    icon: "sparkles",
    description:
      "Claude Codeと対話しながら、要件整理・仕様検討・設計・実装・デバッグまでを進めます。AIに任せる部分とプログラムで確実に処理する部分を分けて設計します。",
    evidence: [
      "ECサイト・倉庫管理を含む業務システムを個人開発",
      "AIが項目の意味を推定し、計算はプログラムが行う月次報告書作成システムを個人開発",
    ],
  },
];
