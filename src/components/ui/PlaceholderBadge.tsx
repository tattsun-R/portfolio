/** 仮の文章・画像に付ける目印。公開前に placeholder: true のデータが無いか確認する */
export function PlaceholderBadge({ show }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span className="ml-2 inline-block rounded border border-amber-300 bg-amber-50 px-1.5 text-xs font-medium text-amber-800">
      仮
    </span>
  );
}
