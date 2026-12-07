type Props = { items: { id: string; label: string }[] };

/** ページ内の目次 */
export function TableOfContents({ items }: Props) {
  return (
    <nav aria-label="目次" className="border-b border-line bg-surface">
      <ul className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-0 px-5 py-2.5 text-sm text-ink-sub sm:px-8">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="inline-block py-1.5 hover:text-accent">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
