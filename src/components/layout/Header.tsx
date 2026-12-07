import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { site } from "@/content/site";
import { profile } from "@/content/profile";

/** ヘッダー。スマートフォンでは MobileMenu で開閉するメニューにする */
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
                <Link href={item.href} className="inline-block py-2 hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu items={site.nav} />
      </div>
    </header>
  );
}
