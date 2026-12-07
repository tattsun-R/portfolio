import Link from "next/link";

/** 存在しないURLにアクセスしたときのページ */
export default function NotFound() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-32 text-center sm:px-8">
      <p className="text-sm font-medium tracking-widest text-accent">404</p>
      <h1 className="mt-3 text-2xl font-bold text-ink">ページが見つかりませんでした</h1>
      <p className="mt-4 text-ink-sub">URLが間違っているか、ページが移動した可能性があります。</p>
      <Link href="/" className="mt-8 inline-block rounded-md bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent/90">
        トップページへ戻る
      </Link>
    </section>
  );
}
