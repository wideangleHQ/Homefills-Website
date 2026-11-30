"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef } from "react";

import type { Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

import { useStore } from "./store-provider";

/**
 * Compact ADD control (Design.md §8.3): a coral ADD button that becomes a − qty + stepper in the
 * same 84 × 36px footprint, so the card never shifts. Quantity lives in the shared cart, so every
 * card, the header badge and the cart page agree.
 */
export function AddControl({ product, className }: { product: Product; className?: string }) {
  const { quantityOf, setProductQuantity } = useStore();
  const qty = quantityOf(product.id);
  const addRef = useRef<HTMLButtonElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<"add" | "plus" | null>(null);

  // The control swaps elements, so hand keyboard focus to its replacement.
  useEffect(() => {
    if (restoreFocus.current === "plus") plusRef.current?.focus();
    if (restoreFocus.current === "add") addRef.current?.focus();
    restoreFocus.current = null;
  }, [qty]);

  const shell = "h-9 w-[5.25rem] rounded-sm edge-ui bg-coral text-sm text-ink";

  if (qty === 0) {
    return (
      <button
        ref={addRef}
        type="button"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => {
          restoreFocus.current = "plus";
          setProductQuantity(product, 1);
        }}
        className={cn(
          shell,
          "relative font-bold tracking-[0.03em] press hover:bg-coral-hover active:bg-coral-pressed after:absolute after:-inset-1",
          className,
        )}
      >
        ADD
      </button>
    );
  }

  const step =
    "grid h-full w-8 place-items-center transition-colors duration-120 hover:bg-coral-hover active:bg-coral-pressed";
  return (
    <div
      role="group"
      aria-label={`${product.name} quantity`}
      className={cn(
        shell,
        "relative flex animate-in items-center justify-between overflow-hidden shadow-hard-sm duration-150 fade-in",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Decrease quantity of ${product.name}`}
        className={step}
        onClick={() => {
          if (qty === 1) restoreFocus.current = "add";
          setProductQuantity(product, qty - 1);
        }}
      >
        <Minus className="size-3.5" />
      </button>
      <output aria-live="polite" className="min-w-4 text-center font-extrabold tabular-nums">
        {qty}
      </output>
      <button
        ref={plusRef}
        type="button"
        aria-label={`Increase quantity of ${product.name}`}
        className={step}
        onClick={() => setProductQuantity(product, qty + 1)}
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
