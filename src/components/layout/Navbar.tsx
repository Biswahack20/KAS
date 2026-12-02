"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { KaLogo } from "@/components/brand/KaLogo";
import { PillButton } from "@/components/ui/PillButton";
import { NAV_LINKS } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#04060A]/85 backdrop-blur-xl"
          : "border-b border-white/[0.04] bg-[#04060A]/55 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Kinetic Apex Studios Home"
          className="text-white transition-opacity hover:opacity-90"
        >
          <KaLogo size="md" />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const isActive = isRouteActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-[#9EA8B8] hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <PillButton
            href="/contact"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Let&apos;s Talk
          </PillButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-[#A4CBEC]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#060A11]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isRouteActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/[0.07] text-white"
                        : "text-[#9EA8B8] hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-white/[0.08] pt-3">
                <PillButton
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full justify-center"
                >
                  Let&apos;s Talk
                </PillButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
