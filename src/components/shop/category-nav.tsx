"use client";

import Image from "next/image";

import { categoryTone } from "@/config/category-tones";
import { categories, type CategorySlug } from "@/data/catalog";
import { cn } from "@/lib/utils";

import { useShopQuery } from "./use-shop-query";

const chip =
  "flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full edge-ui py-1 text-sm font-bold whitespace-nowrap text-ink transition-[background-color,transform,box-shadow] duration-180 ease-standard";

/** Category chips (Design.md §11.6). Selecting one updates ?category= and brings the catalogue into view. */
export function CategoryNav() {
  const { query, update } = useShopQuery();

  const select = (category: CategorySlug | null) => {
    update({ category });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("catalogue")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const options: { slug: CategorySlug | null; name: string; image?: (typeof categories)[number]["image"] }[] = [
    { slug: null, name: "All products" },
    ...categories,
  ];

  return (
    <nav aria-label="Shop by category" className="container-page">
      <ul className="-mx-4 flex snap-x gap-2 overflow-x-auto scroll-px-4 px-4 pt-1 pb-2 [scrollbar-width:none] min-[30rem]:-mx-5 min-[30rem]:px-5 md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
        {options.map((o) => {
          const active = query.category === o.slug;
          return (
            <li key={o.slug ?? "all"}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => select(o.slug)}
                className={cn(
                  chip,
                  o.image ? "pr-4 pl-1" : "px-4",
                  active ? "bg-coral-soft shadow-hard-sm" : "bg-white hover:bg-cream",
                )}
              >
                {o.slug && o.image && (
                  <span
                    className={cn("relative size-9 shrink-0 overflow-hidden rounded-full edge-hair", categoryTone[o.slug])}
                  >
                    <Image src={o.image} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                )}
                {o.name}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function CategoryNavFallback() {
  return <div className="container-page h-14" aria-hidden />;
}
