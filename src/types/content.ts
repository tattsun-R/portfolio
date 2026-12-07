/**
 * 掲載データの型定義
 * 文章・実績・スキルは src/content/ に置き、画面コンポーネントからはこの型で読み込む。
 */

/** 経験の区分。実務経験と個人開発・学習を必ず区別するため、全ての実績・スキルに付ける */
export type ExperienceKind = "work" | "personal" | "learning";

export const experienceKindLabel: Record<ExperienceKind, string> = {
  work: "実務",
  personal: "個人開発",
  learning: "学習",
};

/** 仮の文章・画像には placeholder: true を付ける。画面上に「仮」と表示され、差し替え漏れに気づける */
export type Placeholderable = {
  placeholder?: boolean;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export type Profile = {
  /** 表示名（イニシャル） */
  name: string;
  /** 肩書き */
  role: string;
  /** メインビジュアルのキャッチコピー */
  headline: string;
  /** メインビジュアルの補足文 */
  lead: string;
  /** 自己紹介（段落ごと） */
  about: string[];
  /** 経歴の要約（ラベルと値） */
  facts: { label: string; value: string }[];
  /** 志望する方向性 */
  interests: string[];
  links: ExternalLink[];
} & Placeholderable;

export type Strength = {
  title: string;
  description: string;
  /** lucide-react のアイコン名（src/components/ui/Icon.tsx で対応付け） */
  icon: IconName;
  /** この強みの根拠となる経験 */
  evidence: string[];
};

export type IconName =
  | "workflow"
  | "database"
  | "sparkles"
  | "messages"
  | "code"
  | "server"
  | "repeat";

export type Metric = {
  /** 対象の業務 */
  label: string;
  before: string;
  after: string;
  /** 使った手段 */
  method: string;
};

export type WorkSummary = {
  slug: string;
  title: string;
  kind: ExperienceKind;
  summary: string;
  tags: string[];
  /** 詳細ページのパス。無い場合はカードにリンクを出さない */
  href?: string;
  /** 外部リンク（公開リポジトリなど） */
  links?: ExternalLink[];
  /** 実装の状況を正直に書くための注記 */
  status?: string;
} & Placeholderable;

export type Skill = {
  name: string;
  kind: ExperienceKind;
  /** 経験期間。未確認のものは書かない（推測で年数を入れない） */
  period?: string;
  description: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export type ApproachStep = {
  title: string;
  description: string;
  /** 実際の経験からの具体例 */
  example: string;
};
