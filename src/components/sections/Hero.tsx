import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

/** メインビジュアル。画像は使わず、文字と余白で構成する */
export function Hero() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="text-sm font-medium tracking-widest text-accent">
          {profile.role} / {profile.name}
          <PlaceholderBadge show={profile.placeholder} />
        </p>
        <h1 className="mt-4 text-3xl leading-tight font-bold text-ink sm:text-5xl">{profile.headline}</h1>
        <p className="mt-6 max-w-2xl text-base text-ink-sub sm:text-lg">{profile.lead}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent/90"
          >
            実績を見る
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium text-ink-sub hover:border-accent hover:text-accent"
          >
            自己紹介
          </Link>
        </div>
      </div>
    </section>
  );
}
