import { profile } from "@/content/profile";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {site.copyrightYear} {profile.name}</p>
        <p>掲載内容に会社名・顧客名などの情報は含めていません。</p>
      </div>
    </footer>
  );
}
