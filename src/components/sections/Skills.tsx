import { skillCategories } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { KindTag } from "@/components/ui/KindTag";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="技術スキル"
      description="経験期間は確認できたものだけを記載しています。"
      muted
    >
      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-lg font-bold text-ink">{category.title}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {category.skills.map((skill) => (
                <li key={skill.name} className="rounded-lg border border-line bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-ink">{skill.name}</span>
                    <KindTag kind={skill.kind} />
                    {skill.period && <span className="text-xs text-ink-muted">{skill.period}</span>}
                  </div>
                  <p className="mt-2 text-sm text-ink-sub">{skill.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
