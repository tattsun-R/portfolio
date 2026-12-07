import { approach } from "@/content/approach";
import { Section } from "@/components/ui/Section";

export function Approach() {
  return (
    <Section id="approach" eyebrow="Approach" title="開発・業務改善への取り組み方">
      <ol className="grid gap-6 md:grid-cols-2">
        {approach.map((step, index) => (
          <li key={step.title} className="rounded-lg border border-line p-6">
            <p className="text-sm font-bold text-accent">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
            <p className="mt-3 text-sm text-ink-sub">{step.description}</p>
            <p className="mt-4 border-l-2 border-accent pl-3 text-sm text-ink-sub">{step.example}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
