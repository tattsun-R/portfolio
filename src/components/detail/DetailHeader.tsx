import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ExperienceKind } from "@/types/content";
import { KindTag } from "@/components/ui/KindTag";

type Props = { title: string; kind: ExperienceKind; period?: string; lead?: string };

/** 詳細ページの見出し部分 */
export function DetailHeader({ title, kind, period, lead }: Props) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto max-w-5xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
        <Link href="/#works" className="inline-flex items-center gap-1 py-2 text-sm text-ink-muted hover:text-accent">
          <ArrowLeft className="size-4" aria-hidden />
          実績一覧へ戻る
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <KindTag kind={kind} />
          {period && <span className="text-sm text-ink-muted">{period}</span>}
        </div>
        <h1 className="mt-4 text-2xl leading-snug font-bold text-ink sm:text-4xl">{title}</h1>
        {lead && <p className="mt-5 max-w-3xl text-ink-sub">{lead}</p>}
      </div>
    </header>
  );
}
