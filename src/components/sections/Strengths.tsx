import { Check } from "lucide-react";
import { strengths } from "@/content/strengths";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

export function Strengths() {
  return (
    <Section id="strengths" eyebrow="Strengths" title="得意分野" muted>
      <div className="grid gap-6 md:grid-cols-3">
        {strengths.map((strength) => (
          <article key={strength.title} className="flex flex-col rounded-lg border border-line bg-white p-6">
            <Icon name={strength.icon} className="size-7 text-accent" />
            <h3 className="mt-4 text-lg font-bold text-ink">{strength.title}</h3>
            <p className="mt-3 text-sm text-ink-sub">{strength.description}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink-sub">
              {strength.evidence.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
