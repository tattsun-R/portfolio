import type { LabeledText } from "@/types/content";

/** 見出しと説明のカードを並べる(工夫した点など) */
export function CardGrid({ items }: { items: LabeledText[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="rounded-lg border border-line bg-white p-6">
          <p className="font-bold text-ink">{item.title}</p>
          <p className="mt-2 text-sm text-ink-sub">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
