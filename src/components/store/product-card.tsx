"use client";

import Image from "next/image";

import { formatPrice, getCategory, productSpec, type Product } from "@/data/catalog";

import { AddControl } from "./add-control";
import { useStore } from "./store-provider";

/**
 * Product card (Design.md §9.1): a white clay card with a 1:1 pack tile, the ADD control on the
 * tile's corner, then name, price + pack size, category and one detail line. The Soft Black
 * outline appears on hover/focus; the 1.5px is reserved at rest so nothing shifts.
 */
export function ProductCard({ product, detail = "description" }: { product: Product; detail?: "description" | "spec" }) {
  const { openQuickView } = useStore();
  const spec = productSpec(product);

  return (
    <article className="group flex h-full flex-col gap-2.5 rounded-lg border-[1.5px] border-transparent bg-white p-1.5 shadow-clay-sm transition-[border-color,box-shadow] duration-240 ease-standard focus-within:border-ink focus-within:shadow-clay-md hover:border-ink hover:shadow-clay-md">
      <div className="relative">
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view: ${product.name}`}
          className="relative block aspect-square w-full overflow-hidden rounded-md edge-hair bg-white"
        >
          <Image
            src={product.image}
            alt={`${product.name} pack`}
            fill
            sizes="(min-width: 768px) 224px, 45vw"
            className="object-contain p-[8%] transition-transform duration-240 ease-standard group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </button>
        <AddControl product={product} className="absolute right-2 bottom-2" />
      </div>

      <div className="flex flex-col gap-0.5 px-1.5 pb-1.5">
        <h3 className="line-clamp-2 text-[0.9375rem] leading-snug font-semibold text-ink sm:text-base">
          {product.name}
        </h3>
        <p className="flex items-baseline gap-1.5 text-price font-extrabold tracking-[-0.01em] text-ink tabular-nums sm:text-xl">
          {formatPrice(product.price)}
          <span className="text-meta font-medium tracking-normal text-subtle">{product.packSize}</span>
        </p>
        <p className="text-meta font-medium text-subtle">{getCategory(product.category).name}</p>
        {/* Hidden only on very short screens so the homepage featured row still fits one view. */}
        {detail === "description" ? (
          <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-ink [@media(max-height:42rem)]:hidden">
            {product.description}
          </p>
        ) : (
          spec && <p className="mt-0.5 truncate text-sm text-ink">{spec}</p>
        )}
      </div>
    </article>
  );
}
