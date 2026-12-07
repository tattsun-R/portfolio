import { Code, Database, MessagesSquare, Repeat, Server, Sparkles, Workflow, type LucideProps } from "lucide-react";
import type { IconName } from "@/types/content";

/** content 側ではアイコンを名前で指定し、ここで lucide-react のコンポーネントに対応付ける */
const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  workflow: Workflow,
  database: Database,
  sparkles: Sparkles,
  messages: MessagesSquare,
  code: Code,
  server: Server,
  repeat: Repeat,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden {...props} />;
}
