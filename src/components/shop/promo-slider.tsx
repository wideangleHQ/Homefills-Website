"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import type { Promo } from "@/data/promotions";
import { cn } from "@/lib/utils";

/**
 * Hero promo carousel (Design.md §9.3, §11.11): an outlined promo block with native scroll-snap
 * (swipe, trackpad), arrows from 768px and pagination dots. No autoplay.
 */
export function PromoSlider({ slides }: { slides: Promo[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = (i + slides.length) % slides.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = buttonVariants({
    variant: "secondary",
    size: "icon",
    className: "absolute top-1/2 z-10 hidden -translate-y-1/2 md:inline-flex",
  });

  return (
    <section aria-roledescription="carousel" aria-label="Featured promotions" className="container-page">
      <div className="relative">
        <div
          ref={track}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl edge-strong bg-cream shadow-hard-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              className="relative aspect-[2.1/1] w-full shrink-0 snap-start"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                preload={i === 0}
                sizes="(min-width: 1520px) 1328px, 100vw"
                className="object-cover"
              />
              {slide.overlay && (
                // Sits in the empty wall above the packs (the top ~third of this artwork).
                <div className="absolute top-[7%] left-[4%] flex flex-col gap-1 sm:gap-2">
                  <p className="text-[0.625rem] font-bold text-ink sm:text-meta">{slide.overlay.eyebrow}</p>
                  <p className="font-display text-base leading-none font-extrabold text-ink sm:text-3xl lg:text-[2.5rem]">
                    {slide.overlay.title}
                  </p>
                </div>
              )}
              {/* The whole slide is the link; the label shows as a primary button from 640px. */}
              <Link href={slide.href} className="group absolute inset-0" aria-label={slide.cta}>
                <span
                  className={buttonVariants({
                    size: "sm",
                    className: "absolute right-[3%] bottom-[7%] hidden sm:inline-flex",
                  })}
                >
                  {slide.cta}
                </span>
              </Link>
            </div>
          ))}
        </div>

        <button type="button" aria-label="Previous promotion" onClick={() => go(index - 1)} className={cn(arrow, "left-4")}>
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" aria-label="Next promotion" onClick={() => go(index + 1)} className={cn(arrow, "right-4")}>
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-1">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to promotion ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
            className="group grid size-8 place-items-center"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-[width,background-color] duration-180 ease-standard",
                i === index ? "w-6 border-[1.5px] border-ink bg-coral" : "w-2 bg-ink/25 group-hover:bg-ink/50",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
