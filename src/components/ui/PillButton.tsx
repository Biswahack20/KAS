import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PillButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "outline" | "ghost";
  size?: "sm" | "md";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  variant = "outline",
  size = "md",
  showArrow = true,
  className,
  type = "button",
  ariaLabel,
}: PillButtonProps) {
  const baseStyles = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A4CBEC]",
    variant === "outline" &&
      "pill-outline text-white hover:text-[#F5F7FB]",
    variant === "ghost" &&
      "text-[#D4DCE8] hover:text-white px-0 bg-transparent border-transparent",
    variant === "outline" && (size === "sm" ? "px-5 py-2 text-xs" : "px-6 py-2.5 text-sm"),
    variant === "ghost" && "text-sm",
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 text-[#9EA8B8] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseStyles} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseStyles}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
