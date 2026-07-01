import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand via-brand-2 to-accent shadow-[0_8px_24px_-8px_var(--brand)]">
        <span className="h-3.5 w-3.5 rounded-[5px] bg-background transition-transform duration-300 group-hover:rotate-45" />
      </span>
      <span className="text-lg font-bold tracking-tight text-foreground">
        {siteConfig.name}
      </span>
    </Link>
  );
}
