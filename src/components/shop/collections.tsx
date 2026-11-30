import Image from "next/image";
import Link from "next/link";

import { ProductSlider } from "@/components/store/product-slider";
import { categoryHref, getCategory, productsIn, type CategorySlug, type Product } from "@/data/catalog";
import { collectionFeature } from "@/data/promotions";
import { cn } from "@/lib/utils";

function ViewAll({ slug }: { slug: CategorySlug }) {
  return (
    <Link
      href={categoryHref(slug)}
      className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-ink underline decoration-coral decoration-2 underline-offset-4 hover:decoration-[3px]"
    >
      View all {getCategory(slug).name}
    </Link>
  );
}

function Heading({ id, title, description }: { id: string; title: string; description: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      <p className="text-sm text-ink sm:text-base">{description}</p>
    </div>
  );
}

/** A horizontal product row for one collection, on its category's surface. */
export function CollectionRow({
  id,
  title,
  description,
  slug,
  items = productsIn(slug),
  surface = "bg-cream",
}: {
  id: string;
  title: string;
  description: string;
  slug: CategorySlug;
  items?: Product[];
  /** Section surface class; descriptions stay Soft Black, so any palette pastel works. */
  surface?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("py-8 md:py-12", surface)}>
      <div className="container-page">
        <ProductSlider
          products={items}
          label={title}
          header={<Heading id={id} title={title} description={description} />}
          footer={<ViewAll slug={slug} />}
        />
      </div>
    </section>
  );
}

/**
 * The square "Trusted by Mothers" creative beside its collection on desktop; stacked above it on
 * phones and tablets, where a narrow side column would make the artwork unreadable.
 */
export function FeaturedCollection() {
  const { title, description, category, promo } = collectionFeature;
  return (
    <section aria-labelledby="collection-feature" className="bg-lavender py-8 md:py-12">
      <div className="container-page grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-center lg:gap-10">
        <Link
          href={promo.href}
          aria-label={`${promo.cta}: ${promo.alt}`}
          className="relative mx-auto block aspect-square w-full max-w-md overflow-hidden rounded-xl edge-strong press-lg lg:max-w-none"
        >
          <Image
            src={promo.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 352px, (min-width: 480px) 448px, 100vw"
            className="object-cover"
          />
        </Link>
        <div className="min-w-0">
          <ProductSlider
            products={productsIn(category)}
            label={title}
            header={<Heading id="collection-feature" title={title} description={description} />}
            footer={<ViewAll slug={category} />}
          />
        </div>
      </div>
    </section>
  );
}
