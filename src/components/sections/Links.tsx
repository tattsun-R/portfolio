import { ExternalLink } from "lucide-react";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";

export function Links() {
  return (
    <Section id="links" eyebrow="Links" title="リンク" muted>
      <ul className="flex flex-wrap gap-4">
        {profile.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent"
            >
              {link.label}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
