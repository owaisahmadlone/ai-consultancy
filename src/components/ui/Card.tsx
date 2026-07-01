import { cn } from "@/lib/utils";

export function Card({
  className,
  hover = false,
  children,
}: {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border bg-surface p-6",
        hover && "card-hover",
        className,
      )}
    >
      {children}
    </div>
  );
}
