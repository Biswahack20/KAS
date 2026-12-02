import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  id?: string;
  children: ReactNode;
  className?: string;
  withLightStreak?: boolean;
}

export function GlassCard({
  id,
  children,
  className,
  withLightStreak = true,
}: GlassCardProps) {
  return (
    <div
      id={id}
      className={cn(
        "glass-card group overflow-hidden rounded-2xl",
        className
      )}
    >
      {withLightStreak && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rotate-45 bg-gradient-to-b from-[#A4CBEC]/14 via-[#7EA7CC]/6 to-transparent blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}
      {children}
    </div>
  );
}
