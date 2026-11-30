"use client";

import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useStore } from "@/components/store/store-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { categoryTone } from "@/config/category-tones";
import { primaryNav } from "@/config/navigation";
import { categories, categoryHref } from "@/data/catalog";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";
import { CartLink } from "./site-header";

/** Header controls below 1024px: search, cart and a full-height menu sheet (Design.md §11.3). */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, setSearchOpen } = useStore();
  const close = () => setOpen(false);

  return (
    <div className="flex items-center gap-0.5 lg:hidden">
      <Button variant="ghost" size="icon" aria-label="Search products" onClick={() => setSearchOpen(true)}>
        <Search className="size-5" />
      </Button>
      <CartLink count={cartCount} current={pathname === "/cart"} />
      <Button variant="ghost" size="icon" aria-label="Open navigation menu" onClick={() => setOpen(true)}>
        <Menu className="size-6" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" showCloseButton={false} className="w-[88vw] max-w-sm gap-0 p-0">
          <SheetHeader className="flex flex-row items-center justify-between border-b border-line px-5 py-3">
            <SheetTitle>
              <Logo className="h-9" />
            </SheetTitle>
            <Button variant="ghost" size="icon" aria-label="Close menu" onClick={close}>
              <X className="size-5" />
            </Button>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav aria-label="Menu">
              <ul className="flex flex-col gap-1">
                {primaryNav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center rounded-sm px-3.5 text-lg font-bold text-ink transition-colors hover:bg-coral-soft",
                          active && "bg-coral-soft",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <h2 className="mt-8 mb-3 font-sans text-sm font-bold text-subtle">Shop by category</h2>
            <ul className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={categoryHref(c.slug)}
                    onClick={close}
                    className={cn(
                      "flex min-h-14 items-center rounded-sm edge-ui px-3 text-sm font-bold text-ink press",
                      categoryTone[c.slug],
                    )}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-subtle">
              Trust of purity as mother &amp; child: spices, blends and superfoods selected in small batches.
            </p>
          </div>

          <div className="border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <Link href="/shop" onClick={close} className={buttonVariants({ className: "w-full" })}>
              Shop now
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
