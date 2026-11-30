"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * SmoothScroll provider
 *
 * Implements high-performance inertial smooth scrolling across the entire Homefills website.
 * - Respects prefers-reduced-motion
 * - Coordinates smoothly with header visibility & scroll triggers
 * - Provides graceful anchor scroll offsets
 */
export function SmoothScroll({ children }: { children?: ReactNode }) {
  useEffect(() => {
    // Respect system prefers-reduced-motion setting
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
      wheelMultiplier: 1.0,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          // Same offset the CSS uses for anchors: the sticky header + announcement bar.
          const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
          lenis.scrollTo(el as HTMLElement, { offset: -offset });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

