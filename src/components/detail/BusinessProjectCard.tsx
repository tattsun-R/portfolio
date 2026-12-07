import type { BusinessProject } from "@/types/content";
import { Icon } from "@/components/ui/Icon";
import { KindTag } from "@/components/ui/KindTag";
import { Tag } from "@/components/ui/Tag";
import { BulletList } from "@/components/detail/BulletList";

/** 実務実績の1件分 */
export function BusinessProjectCard({ project }: { project: BusinessProject }) {
  return (
    <article id={project.id} className="scroll-mt-24 rounded-lg border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <Icon name={project.icon} className="size-6 text-accent" />
        <KindTag kind="work" />
        <span className="text-sm text-ink-muted">期間:{project.period}</span>
      </div>
      <h3 className="mt-4 text-xl font-bold text-ink">{project.title}</h3>
      <p className="mt-3 text-ink-sub">{project.summary}</p>

      <div className="mt-6">
        <p className="text-sm font-medium text-ink-muted">担当工程</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.phases.map((phase) => (
            <li key={phase} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
              {phase}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-bold text-ink">取り組んだこと</p>
          <div className="mt-3 text-sm">
            <BulletList items={project.details} muted />
          </div>
        </div>
        <div>
          <p className="font-bold text-ink">成果</p>
          <div className="mt-3 text-sm">
            <BulletList items={project.results} />
          </div>
        </div>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
        {project.tech.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
