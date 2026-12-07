import type { LabeledText } from "@/types/content";

/** 番号付きの流れ(データの流れ・開発工程など) */
export function FlowSteps({ steps }: { steps: LabeledText[] }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-accent-soft pl-8">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span className="absolute top-0 -left-[2.6rem] flex size-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
            {index + 1}
          </span>
          <p className="font-bold text-ink">{step.title}</p>
          <p className="mt-1 text-sm text-ink-sub">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
