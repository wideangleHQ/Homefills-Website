import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { categories, categoryHref } from "@/data/catalog";

/**
 * Closing call to action: one Sunshine Yellow promotional panel (Design.md §9.3) on the cream page,
 * with the primary Shop action and quick links into each category.
 */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-cream py-10 md:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="grid gap-8 rounded-xl edge-strong bg-sun p-6 shadow-hard-lg sm:p-8 lg:grid-cols-12 lg:items-end lg:gap-14 lg:p-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <h2 id="final-title" className="max-w-[18ch] text-display">
              Stock your kitchen with Homefills.
            </h2>
            <p className="max-w-lg text-lead text-ink">
              Browse the complete range of spices, blends, superfoods and staples.
            </p>
            <Link href="/shop" className={buttonVariants({ size: "lg", className: "mt-2" })}>
              Shop all products
            </Link>
          </div>

          <nav aria-label="Shop by category" className="lg:col-span-5">
            <ul className="grid grid-cols-2 border-t-[1.5px] border-ink">
              {categories.map((c) => (
                <li key={c.slug} className="border-b-[1.5px] border-ink">
                  <Link
                    href={categoryHref(c.slug)}
                    className="flex min-h-12 items-center py-2 pr-3 text-[0.9375rem] font-bold text-ink decoration-ink decoration-2 underline-offset-4 hover:underline"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
