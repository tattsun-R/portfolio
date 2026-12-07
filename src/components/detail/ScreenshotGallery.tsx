import Image from "next/image";
import type { Screenshot } from "@/types/content";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

/** スクリーンショットの一覧。縦長(スマートフォン)の画像は幅を狭くして表示する */
export function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {screenshots.map((shot) => {
        const portrait = shot.height > shot.width;
        return (
          <figure key={shot.src} className={portrait ? "md:col-span-2" : undefined}>
            <div className={`overflow-hidden rounded-lg border border-line bg-surface ${portrait ? "mx-auto max-w-[260px]" : ""}`}>
              {/* 小さい画面でも細部を見られるよう、押すと原寸の画像を開く */}
              <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`${shot.alt}(原寸で開く)`}>
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="h-auto w-full" />
              </a>
            </div>
            <figcaption className="mt-3 text-sm text-ink-sub">
              {shot.caption}
              <PlaceholderBadge show={shot.placeholder} />
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
