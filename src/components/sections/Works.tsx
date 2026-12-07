import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { metrics, works } from "@/content/works";
import { Section } from "@/components/ui/Section";
import { KindTag } from "@/components/ui/KindTag";
import { Tag } from "@/components/ui/Tag";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export function Works() {
  return (
    <Section
      id="works"
      eyebrow="Works"
      title="制作・業務実績"
      description="「実務」は業務で担当したもの、「個人開発」は業務外で自主的に開発したものです。"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {works.map((work) => (
          <article key={work.slug} className="flex flex-col rounded-lg border border-line p-6">
            <div>
              <KindTag kind={work.kind} />
              <PlaceholderBadge show={work.placeholder} />
            </div>
            <h3 className="mt-3 text-lg leading-snug font-bold text-ink">{work.title}</h3>
            <p className="mt-3 text-sm text-ink-sub">{work.summary}</p>
            {work.status && <p className="mt-3 text-xs text-ink-muted">{work.status}</p>}
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {work.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-4 pt-4 text-sm font-medium">
              {work.href && (
                <Link href={work.href} className="inline-flex items-center gap-1 py-2 text-accent hover:underline">
                  詳しく見る
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
              {work.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 text-accent hover:underline"
                >
                  {link.label}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-16 text-lg font-bold text-ink">業務改善の成果(実務)</h3>
      {/* スマートフォンでは表が横にはみ出すため、カード表示にする */}
      <ul className="mt-6 grid gap-3 sm:hidden">
        {metrics.map((metric) => (
          <li key={metric.label} className="rounded-lg border border-line p-4">
            <p className="text-sm text-ink">
              {metric.label}
              <span className="ml-2 text-xs text-ink-muted">{metric.method}</span>
            </p>
            <p className="mt-2 text-sm text-ink-sub">
              {metric.before} → <span className="text-lg font-bold text-accent">{metric.after}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden sm:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-ink-muted">
            <tr>
              <th className="py-3 pr-4 font-medium">対象の業務</th>
              <th className="py-3 pr-4 font-medium">改善前</th>
              <th className="py-3 pr-4 font-medium">改善後</th>
              <th className="py-3 font-medium">手段</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-sub">
            {metrics.map((metric) => (
              <tr key={metric.label}>
                <td className="py-3 pr-4 text-ink">{metric.label}</td>
                <td className="py-3 pr-4">{metric.before}</td>
                <td className="py-3 pr-4 font-bold text-accent">{metric.after}</td>
                <td className="py-3">{metric.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
