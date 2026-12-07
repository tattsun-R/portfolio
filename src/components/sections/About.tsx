import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="自己紹介">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-ink-sub">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="space-y-6">
          <dl className="divide-y divide-line rounded-lg border border-line">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                <dt className="text-ink-muted">{fact.label}</dt>
                <dd className="text-right font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-sm text-ink-muted">志望する方向性</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li key={interest} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
