import type { ReactNode } from "react";

type Props = {
  id?: string;
  /** 英字の小見出し(例: About) */
  eyebrow: string;
  title: string;
  description?: string;
  /** 背景を薄いグレーにする(セクションの区切りを分かりやすくするため) */
  muted?: boolean;
  children: ReactNode;
};

/** 各セクションの共通の枠。余白と見出しの形をそろえる */
export function Section({ id, eyebrow, title, description, muted, children }: Props) {
  return (
    <section id={id} className={muted ? "bg-surface" : "bg-white"}>
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
        {description && <p className="mt-4 max-w-3xl text-ink-sub">{description}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
