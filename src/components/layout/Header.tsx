import Link from "next/link";
import { Menu } from "lucide-react";
import { site } from "@/content/site";
import { profile } from "@/content/profile";

/** ヘッダー。スマートフォンでは <details> で開閉するメニューにする(JavaScript不要) */
export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-wide text-ink">
          {profile.name}
          <span className="ml-2 text-sm font-medium text-ink-muted">Portfolio</span>
        </Link>

        <nav aria-label="メインナビゲーション" className="hidden md:block">
          <ul className="flex gap-6 text-sm text-ink-sub">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded p-2 text-ink-sub [&::-webkit-details-marker]:hidden">
            <Menu className="size-6" aria-hidden />
            <span className="sr-only">メニュー</span>
          </summary>
          <nav aria-label="メインナビゲーション(モバイル)" className="absolute right-0 mt-2 w-48 rounded-md border border-line bg-white py-2 shadow-sm">
            <ul className="text-sm text-ink-sub">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block px-4 py-2 hover:bg-surface hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
