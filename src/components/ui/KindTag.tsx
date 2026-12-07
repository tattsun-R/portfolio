import { experienceKindLabel, type ExperienceKind } from "@/types/content";

const styles: Record<ExperienceKind, string> = {
  work: "bg-accent text-white",
  personal: "bg-accent-soft text-accent",
  learning: "border border-line text-ink-muted",
};

/** 実務/個人開発/学習の区分を示すラベル */
export function KindTag({ kind }: { kind: ExperienceKind }) {
  return (
    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${styles[kind]}`}>
      {experienceKindLabel[kind]}
    </span>
  );
}
