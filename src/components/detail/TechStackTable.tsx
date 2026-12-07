import type { TechItem } from "@/types/content";
import { Tag } from "@/components/ui/Tag";

export function TechStackTable({ stack }: { stack: TechItem[] }) {
  return (
    <dl className="divide-y divide-line rounded-lg border border-line bg-white">
      {stack.map((row) => (
        <div key={row.layer} className="grid gap-2 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-ink-muted">{row.layer}</dt>
          <dd className="flex flex-wrap gap-2">
            {row.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
