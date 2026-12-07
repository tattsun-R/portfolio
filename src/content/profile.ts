import type { Profile } from "@/types/content";

/**
 * プロフィール・自己紹介
 * 会社名・顧客名は書かない。
 */
export const profile: Profile = {
  name: "T.H",
  role: "社内SE",
  headline: "業務を理解し、仕組みで改善する。",
  lead: "社内SEとして、企業間のデータ連携(EDI)と、VBA・RPA・バッチ・GASによる業務の自動化に取り組んでいます。個人開発では、生成AI(Claude Code)と対話しながら、要件定義から実装・テストまでを一人で進めています。",
  about: [
    "社内SEとして、EDIの設計とデータ連携の対応を担当しています。連携でエラーが起きたときは、データベース上のデータを確認して原因を調べ、問い合わせに対応しています。",
    "あわせて、現場の担当者へのヒアリングから要件定義・開発・運用補助までを行い、VBA・RPA・バッチ・GASで定型業務を自動化してきました。VBAは前職を含めて7年以上使っています。",
    "個人開発では、生成AIを使って業務システムやWebアプリケーションを作っています。仕様や設計の判断は自分で行い、実装はAIとの対話で進め、テストで動作を確かめるという進め方です。",
  ],
  facts: [
    { label: "職種", value: "社内SE" },
    { label: "エンジニア歴", value: "1年8か月" },
    { label: "VBAの使用歴", value: "7年以上(前職を含む)" },
  ],
  interests: ["AIエンジニア", "DX推進", "業務設計", "業務効率化"],
  links: [{ label: "GitHub", href: "https://github.com/tattsun-R" }],
};
