import {
  Workflow,
  BrainCircuit,
  MessagesSquare,
  Database,
  Compass,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Workflow,
  BrainCircuit,
  MessagesSquare,
  Database,
  Compass,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = iconMap[name] ?? Compass;
  return <Cmp className={className} aria-hidden />;
}
