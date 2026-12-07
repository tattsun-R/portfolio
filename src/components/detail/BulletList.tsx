import { Check } from "lucide-react";

export function BulletList({ items, muted }: { items: string[]; muted?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink-sub">
          <Check className={`mt-1 size-4 shrink-0 ${muted ? "text-ink-muted" : "text-accent"}`} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
