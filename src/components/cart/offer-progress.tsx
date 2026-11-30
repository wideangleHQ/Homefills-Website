"use client";

import { Check } from "lucide-react";

import { formatPrice } from "@/data/catalog";
import type { OfferConfig } from "@/data/offers";
import type { CartPricing } from "@/lib/cart-pricing";
import { cn } from "@/lib/utils";

/**
 * Milestone progress bar for the demo cart offers (Design.md §11.10). Width and messages derive
 * from the eligible subtotal, so every quantity change updates it immediately.
 */
export function OfferProgress({
  pricing,
  offers,
  compact = false,
}: {
  pricing: CartPricing;
  offers: OfferConfig;
  compact?: boolean;
}) {
  const [delivery, discount] = pricing.milestones;
  const end = discount.threshold;
  const fill = Math.min(100, (pricing.eligibleSubtotal / end) * 100);
  const deliveryAt = (delivery.threshold / end) * 100;
  const pct = offers.discount.percent;

  const status = discount.unlocked
    ? { title: `Great choice! You've unlocked ${pct}% OFF.`, sub: "Free delivery is included too." }
    : delivery.unlocked
      ? {
          title: "Congratulations! You've unlocked FREE DELIVERY.",
          sub: `Add ${formatPrice(discount.remaining)} more to unlock ${pct}% OFF!`,
        }
      : {
          title: `Add ${formatPrice(delivery.remaining)} more to unlock FREE DELIVERY!`,
          sub: `${formatPrice(discount.remaining)} more unlocks ${pct}% OFF.`,
        };

  const markers = [
    { m: delivery, at: deliveryAt, label: "Free delivery" },
    { m: discount, at: 100, label: `${pct}% off` },
  ];

  return (
    <section
      aria-label="Cart offers"
      className={cn("rounded-lg edge-ui bg-white shadow-hard-sm", compact ? "p-4" : "p-4 sm:p-5")}
    >
      <div className="flex items-start justify-between gap-3">
        <div aria-live="polite" className="min-w-0">
          <p className={cn("font-bold text-ink", compact ? "text-sm" : "text-[0.9375rem] sm:text-base")}>
            {status.title}
          </p>
          <p className="mt-0.5 text-meta text-subtle">{status.sub}</p>
        </div>
        {offers.isDemo && (
          <span className="shrink-0 rounded-xs bg-sun-soft px-2 py-1 text-micro font-extrabold tracking-[0.04em] text-ink uppercase">
            Demo offer
          </span>
        )}
      </div>

      <div className="relative mt-5 mb-12 px-2.5">
        <div
          role="progressbar"
          aria-label="Progress towards demo offers"
          aria-valuemin={0}
          aria-valuemax={end}
          aria-valuenow={Math.min(pricing.eligibleSubtotal, end)}
          aria-valuetext={`${formatPrice(pricing.eligibleSubtotal)} of ${formatPrice(end)}`}
          className="h-2.5 overflow-hidden rounded-full border-[1.5px] border-ink bg-disabled"
        >
          <div
            className="h-full rounded-full bg-coral transition-[width] duration-[320ms] ease-standard motion-reduce:transition-none"
            style={{ width: `${fill}%` }}
          />
        </div>

        {markers.map(({ m, at, label }) => {
          // The last marker sits on the bar's end, so its label right-aligns to it instead of
          // centring past the card edge; labels stack on two lines so they never collide.
          const last = at === 100;
          return (
            <div
              key={m.id}
              className={cn(
                "absolute top-1.5 flex flex-col",
                last ? "-translate-x-[calc(100%-0.625rem)] items-end text-right" : "-translate-x-1/2 items-center text-center",
              )}
              style={{ left: `calc(0.625rem + (100% - 1.25rem) * ${at / 100})` }}
            >
              <span
                className={cn(
                  "-mt-3 grid size-5 place-items-center rounded-full border-[1.5px] border-ink transition-colors duration-[320ms]",
                  m.unlocked ? "bg-sun" : "bg-white",
                )}
              >
                {m.unlocked && <Check className="size-3 text-ink" strokeWidth={3.25} aria-hidden />}
              </span>
              <span
                className={cn(
                  "mt-1 flex flex-col text-micro leading-tight whitespace-nowrap sm:text-meta",
                  m.unlocked ? "font-extrabold text-ink" : "font-medium text-subtle",
                )}
              >
                <span className="tabular-nums">{formatPrice(m.threshold)}</span>
                <span>{label}</span>
                <span className="sr-only">{m.unlocked ? " unlocked" : ` locked, ${formatPrice(m.remaining)} to go`}</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
