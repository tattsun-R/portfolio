import type { SkillCategory } from "@/types/content";

/**
 * 技術スキル
 * period は確認できたものだけ書く。未確認のものは空欄にする(推測で年数を入れない)。
 */
export const skillCategories: SkillCategory[] = [
  {
    title: "言語・スクリプト",
    skills: [
      { name: "VBA", kind: "work", period: "7年以上(前職を含む)", description: "Excelを使った業務の効率化・自動化" },
      { name: "Google Apps Script", kind: "work", period: "半年〜1年", description: "スプレッドシートを使ったデータ管理・連携の仕組みづくり" },
      { name: "VB.NET", kind: "work", period: "半年未満", description: "既存業務システムのWeb化に伴う開発" },
      { name: "JavaScript", kind: "work", description: "Webアプリケーションの開発" },
      { name: "HTML", kind: "work", description: "Webアプリケーションの画面作成" },
      { name: "SQL", kind: "work", description: "データベースの操作・データの取得" },
      { name: "バッチファイル", kind: "work", period: "1年半以上", description: "定型処理・業務処理の自動化" },
      { name: "TypeScript", kind: "personal", description: "個人開発の業務システム・Webアプリケーション" },
      { name: "Java", kind: "learning", description: "プログラミングスクールで基礎を学習" },
    ],
  },
  {
    title: "フレームワーク・開発環境",
    skills: [
      { name: "ASP.NET", kind: "work", period: "半年未満", description: "VB.NETによるWebアプリケーション開発" },
      { name: "Azure DevOps", kind: "work", period: "半年未満", description: "開発プロジェクトでの利用" },
      { name: "clasp", kind: "work", description: "GASプロジェクトの管理・デプロイ(実務・個人開発)" },
      { name: "Next.js", kind: "personal", description: "業務システム・ECサイトの開発" },
      { name: "Nuxt3", kind: "personal", description: "月次報告書作成システムの画面" },
      { name: "Git / GitHub", kind: "personal", description: "ソースコード管理・GitHub ActionsによるCI" },
      { name: "Spring Boot", kind: "learning", description: "Javaの学習時に使用" },
    ],
  },
  {
    title: "データベース・データ連携",
    skills: [
      { name: "EDI", kind: "work", period: "1年半以上", description: "企業間データ連携の設計書作成・連携テスト" },
      { name: "データマッピング", kind: "work", period: "1年半以上", description: "連携元・連携先のデータ項目の対応付け" },
      { name: "データ連携設計", kind: "work", period: "1年半以上", description: "システム間のデータ連携の設計・検証" },
      { name: "Oracle SQL Developer", kind: "work", period: "1年半以上", description: "Oracleデータベースの操作" },
      { name: "SQL Server", kind: "work", period: "半年未満", description: "Webアプリケーションのデータベース" },
      { name: "PostgreSQL / Supabase", kind: "personal", description: "テーブル設計・DB関数による在庫処理" },
    ],
  },
  {
    title: "業務改善・自動化",
    skills: [
      { name: "RPA", kind: "work", period: "1年半以上", description: "利用者へのヒアリング・業務の自動化" },
      { name: "業務分析・業務整理", kind: "work", description: "利用者へのヒアリング・課題や要望の整理" },
      { name: "業務フロー改善", kind: "work", description: "業務の仕組みや運用の改善" },
    ],
  },
  {
    title: "生成AI",
    skills: [
      { name: "Claude Code", kind: "personal", description: "AIとの対話による要件整理・設計・実装・デバッグ" },
      { name: "Claude API(Tool Use)", kind: "personal", description: "Excelの列の意味推定を構造化した出力で受け取る仕組み" },
    ],
  },
];
