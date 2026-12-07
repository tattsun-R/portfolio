type Props = { items: { id: string; label: string }[] };

/** ページ内の目次 */
export function TableOfContents({ items }: Props) {
  return (
    <nav aria-label="目次" className="border-b border-line bg-surface">
      <ul className="mx-auto flex max-w-5xl gap-x-5 gap-y-2 overflow-x-auto px-5 py-4 text-sm whitespace-nowrap text-ink-sub sm:flex-wrap sm:px-8">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="hover:text-accent">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
