import { cn } from "@/lib/utils";

interface SectionEyebrowProps {
  label: string;
  pill?: boolean;
  dot?: boolean;
  className?: string;
}

export function SectionEyebrow({
  label,
  pill = false,
  dot = false,
  className,
}: SectionEyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#8E9BAC] uppercase",
        pill &&
          "rounded-full border border-white/15 bg-[#0A0F18]/80 px-4 py-1.5 backdrop-blur-md",
        className
      )}
    >
      <span>{`// ${label}`}</span>
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#D7E8F8] shadow-[0_0_8px_rgba(164,203,236,0.9)]"
        />
      )}
    </div>
  );
}
