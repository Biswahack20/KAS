import { cn } from "@/lib/utils";

interface KaLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function KaLogo({
  className,
  showWordmark = true,
  size = "md",
}: KaLogoProps) {
  const iconDimensions =
    size === "sm"
      ? "h-5 w-8"
      : size === "lg"
        ? "h-8 w-12"
        : "h-6 w-9";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        viewBox="0 0 54 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn(iconDimensions, "shrink-0")}
      >
        {/* Sharp K left stem & diagonal blades */}
        <path
          d="M2 29L10.5 3H17.5L9 29H2Z"
          fill="currentColor"
        />
        <path
          d="M14.5 16.5L26 3H34L20.5 17.5L28 29H20.5L14.5 16.5Z"
          fill="currentColor"
        />
        {/* Sharp A apex & forward-leaning geometry */}
        <path
          d="M28.5 29L39 3H45.5L52 29H45L41.8 14L35.5 29H28.5Z"
          fill="currentColor"
        />
        <path
          d="M36 22.5H45.5L47 26.5H34.5L36 22.5Z"
          fill="currentColor"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[11px] font-bold tracking-[0.22em] text-white uppercase">
            KINETIC APEX
          </span>
          <span className="mt-1 font-display text-[9px] font-semibold tracking-[0.26em] text-[#9EA8B8] uppercase">
            STUDIOS
          </span>
        </div>
      )}
    </div>
  );
}
