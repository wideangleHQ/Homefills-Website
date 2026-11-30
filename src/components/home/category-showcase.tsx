import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { categoryTone } from "@/config/category-tones";
import { categories, categoryHref } from "@/data/catalog";
import { cn } from "@/lib/utils";

import { ParallaxFrame } from "./parallax-frame";
import { SectionHeading } from "./section-heading";

/**
 * Category cards (Design.md §9.2): each category on its fixed pastel surface with a Soft Black
 * outline and hard shadow, the supplied artwork inside, and the name in the display face.
 * The middle column steps down on desktop for an editorial rhythm.
 */
export function CategoryShowcase() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="section-y bg-cream">
      <div className="container-page">
        <SectionHeading
          id="categories-title"
          eyebrow="Categories"
          title="Six shelves of the Homefills pantry."
          description="From whole and ground spices to superfoods and kitchen staples."
          action={{ label: "View all products", href: "/shop" }}
        />

        <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-3 md:gap-y-8 lg:gap-x-7 lg:pb-12 lg:[&>li:nth-child(3n+2)]:translate-y-12">
          {categories.map((category, i) => (
            <li key={category.slug}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Link
                  href={categoryHref(category.slug)}
                  className={cn(
                    "group flex h-full flex-col gap-3 rounded-xl edge-strong p-2 press-lg sm:p-3 md:gap-4",
                    categoryTone[category.slug],
                  )}
                >
                  <ParallaxFrame>
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1536px) 460px, (min-width: 768px) 32vw, 48vw"
                      className="object-cover"
                    />
                  </ParallaxFrame>
                  <span className="flex flex-col gap-1 px-1 pb-1 sm:px-1.5">
                    <span className="font-display text-lg leading-tight font-bold text-ink sm:text-h3-display">
                      {category.name}
                    </span>
                    <span className="hidden text-sm text-ink sm:block">{category.includes}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
