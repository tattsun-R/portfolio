import type { Metadata } from "next";
import { ecWarehouse as project } from "@/content/ecWarehouse";
import { Section } from "@/components/ui/Section";
import { DetailHeader } from "@/components/detail/DetailHeader";
import { TableOfContents } from "@/components/detail/TableOfContents";
import { ScreenshotGallery } from "@/components/detail/ScreenshotGallery";
import { ArchitectureDiagram } from "@/components/detail/ArchitectureDiagram";
import { FlowSteps } from "@/components/detail/FlowSteps";
import { TechStackTable } from "@/components/detail/TechStackTable";
import { CardGrid } from "@/components/detail/CardGrid";
import { BulletList } from "@/components/detail/BulletList";

export const metadata: Metadata = {
  title: "グッズのアーカイブ・EC・倉庫管理システム",
  description: project.overview[0],
};

const toc = [
  { id: "overview", label: "概要" },
  { id: "background", label: "背景・目的" },
  { id: "features", label: "主な機能" },
  { id: "screens", label: "画面" },
  { id: "architecture", label: "構成図" },
  { id: "data-flow", label: "データの流れ" },
  { id: "tech", label: "使用技術" },
  { id: "process", label: "開発工程・担当範囲" },
  { id: "highlights", label: "工夫した点" },
  { id: "roadmap", label: "今後の改善予定" },
];

export default function EcWarehousePage() {
  return (
    <>
      <DetailHeader title={project.title} kind={project.kind} period={project.period} />
      <TableOfContents items={toc} />

      <Section id="overview" eyebrow="Overview" title="プロジェクト概要">
        <div className="max-w-3xl space-y-4 text-ink-sub">
          {project.overview.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="background" eyebrow="Background" title="開発背景・目的" muted>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4 text-ink-sub">
            {project.background.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <p className="font-bold text-ink">目指したこと</p>
            <div className="mt-4">
              <BulletList items={project.goals} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="features" eyebrow="Features" title="主な機能" description="実装済みの機能だけを記載しています。未実装の機能は「今後の改善予定」にまとめています。">
        <div className="grid gap-8 lg:grid-cols-3">
          {project.features.map((group) => (
            <div key={group.group}>
              <h3 className="border-b-2 border-accent pb-2 font-bold text-ink">{group.group}</h3>
              <dl className="mt-4 space-y-4">
                {group.items.map((item) => (
                  <div key={item.title}>
                    <dt className="font-medium text-ink">{item.title}</dt>
                    <dd className="mt-1 text-sm text-ink-sub">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="screens"
        eyebrow="Screens"
        title="実際の画面"
        description="開発環境で仮データを表示して撮影しました。ツアー名と管理番号は表示を置き換えています。画像を押すと原寸で開きます。"
        muted
      >
        <ScreenshotGallery screenshots={project.screenshots} />
      </Section>

      <Section id="architecture" eyebrow="Architecture" title="システム構成図">
        <ArchitectureDiagram />
      </Section>

      <Section id="data-flow" eyebrow="Data Flow" title="データの流れ" description="譲渡の申込から発送まで、1点の商品がたどる流れです。" muted>
        <div className="max-w-2xl">
          <FlowSteps steps={project.dataFlow} />
          <p className="mt-8 rounded-lg border border-line bg-white p-5 text-sm text-ink-sub">{project.dataFlowNote}</p>
        </div>
      </Section>

      <Section id="tech" eyebrow="Tech Stack" title="使用技術">
        <TechStackTable stack={project.techStack} />
      </Section>

      <Section id="process" eyebrow="Process" title="開発工程・担当範囲" muted>
        <div className="max-w-2xl">
          <FlowSteps steps={project.process} />
          <p className="mt-8 rounded-lg border border-line bg-white p-5 text-sm text-ink-sub">{project.roleNote}</p>
        </div>
      </Section>

      <Section id="highlights" eyebrow="Highlights" title="工夫した点">
        <CardGrid items={project.highlights} />
      </Section>

      <Section id="roadmap" eyebrow="Roadmap" title="今後の改善予定" description="以下はまだ実装していません。" muted>
        <BulletList items={project.roadmap} muted />
      </Section>
    </>
  );
}
