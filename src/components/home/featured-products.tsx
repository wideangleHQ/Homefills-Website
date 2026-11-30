import Link from "next/link";

import { ProductSlider } from "@/components/store/product-slider";
import { featuredProducts } from "@/data/catalog";

/*
 * Featured products on Pastel Mint (fresh food). One-viewport section: min-height is the space below
 * the header + announcement bar (and, below lg, above the bottom nav + safe area). Card widths are
 * dvh-aware so it fits without clipping; capped at 44rem so tall monitors don't gain empty bands.
 */
export function FeaturedProducts() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-title"
      className="flex min-h-[min(44rem,calc(100dvh-var(--chrome-h)-var(--bottom-nav-h)-env(safe-area-inset-bottom)))] flex-col justify-center bg-mint py-4 sm:py-6 md:py-[clamp(1rem,3.5dvh,2rem)] lg:min-h-[min(44rem,calc(100dvh-var(--chrome-h)))]"
    >
      <div className="container-page w-full">
        <ProductSlider
          products={featuredProducts}
          label="Featured products"
          header={
            <div className="flex max-w-3xl flex-col gap-1 md:gap-2">
              <h2 id="featured-title" className="text-h2">
                A Little Goodness for Every Kitchen.
              </h2>
              <p className="max-w-xl text-sm text-ink sm:text-base md:text-lead">
                Explore some of our favourites, thoughtfully selected for your everyday cooking.
              </p>
            </div>
          }
          footer={
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6">
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center text-sm font-bold text-ink underline decoration-coral decoration-2 underline-offset-4 hover:decoration-[3px] [@media(max-height:36rem)]:min-h-9"
              >
                View all products
              </Link>
              <p className="text-meta text-subtle">Prices and pack sizes shown are demo placeholders.</p>
            </div>
          }
        />
      </div>
    </section>
  );
}
