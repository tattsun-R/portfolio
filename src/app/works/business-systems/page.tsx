import type { Metadata } from "next";
import { businessIntro, businessProjects } from "@/content/business";
import { metrics } from "@/content/works";
import { Section } from "@/components/ui/Section";
import { DetailHeader } from "@/components/detail/DetailHeader";
import { TableOfContents } from "@/components/detail/TableOfContents";
import { BusinessProjectCard } from "@/components/detail/BusinessProjectCard";

export const metadata: Metadata = {
  title: "実務実績(業務システム開発・データ連携・業務自動化)",
  description: businessIntro,
};

export default function BusinessSystemsPage() {
  return (
    <>
      <DetailHeader title="業務システム開発・データ連携・業務自動化" kind="work" lead={businessIntro} />
      <TableOfContents
        items={[{ id: "summary", label: "成果のまとめ" }, ...businessProjects.map((p) => ({ id: p.id, label: p.title }))]}
      />

      <Section id="summary" eyebrow="Results" title="業務改善の成果のまとめ">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <li key={m.label} className="rounded-lg border border-line p-5">
              <p className="text-sm text-ink-muted">
                {m.label}({m.method})
              </p>
              <p className="mt-3 text-sm text-ink-sub line-through decoration-ink-muted/60">{m.before}</p>
              <p className="text-2xl font-bold text-accent">{m.after}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Projects" title="担当した業務" muted>
        <div className="space-y-8">
          {businessProjects.map((project) => (
            <BusinessProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
