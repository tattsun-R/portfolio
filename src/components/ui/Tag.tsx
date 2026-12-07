/** 技術名などの小さなタグ */
export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded border border-line bg-white px-2 py-0.5 text-xs text-ink-sub">{children}</span>;
}
