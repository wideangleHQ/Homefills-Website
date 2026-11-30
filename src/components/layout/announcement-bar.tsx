"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface AnnouncementBarProps {
  isVisible?: boolean;
  isHome?: boolean;
  className?: string;
}

const link =
  "font-bold text-sun underline decoration-sun/50 underline-offset-4 transition-colors hover:decoration-sun";

/**
 * Soft Black announcement bar (Design.md §11.1). Verified brand statements only. On phones it
 * alternates between two short messages every 5s, and holds still under reduced motion.
 */
export function AnnouncementBar({ isVisible = true, isHome = false, className }: AnnouncementBarProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActiveSlide((prev) => (prev === 0 ? 1 : 0)), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      className={cn(
        "on-dark w-full overflow-hidden bg-ink text-cream transition-[max-height,opacity] duration-[240ms] ease-standard",
        // On the homepage it stays collapsed until the hero has been scrolled past.
        isHome && !isVisible ? "pointer-events-none max-h-0 opacity-0" : "max-h-(--announce-h) opacity-100",
        className,
      )}
    >
      <div className="container-page flex h-(--announce-h) items-center justify-center text-center text-meta">
        <p className="hidden items-center gap-x-3 sm:flex">
          <span>Trust of purity as mother &amp; child.</span>
          <span aria-hidden className="size-1 rounded-full bg-cream" />
          <span>Spices, blends, superfoods &amp; staples.</span>
          <Link href="/shop" className={link}>
            Shop now
          </Link>
        </p>

        <div className="relative h-5 w-full sm:hidden">
          <p
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-opacity duration-[320ms]",
              activeSlide === 0 ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <span className="truncate font-semibold">Trust of purity as mother &amp; child.</span>
          </p>
          <p
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-[320ms]",
              activeSlide === 1 ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <span className="truncate">Spices, blends &amp; staples.</span>
            <Link href="/shop" className={cn(link, "shrink-0")} tabIndex={activeSlide === 1 ? undefined : -1}>
              Shop now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
