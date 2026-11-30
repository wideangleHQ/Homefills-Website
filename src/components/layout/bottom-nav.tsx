"use client";

import { House, LayoutGrid, Search, ShoppingBag, Store, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useStore } from "@/components/store/store-provider";
import { cn } from "@/lib/utils";

import { CountBadge } from "./site-header";

const itemClass =
  "relative flex h-(--bottom-nav-h) min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-micro font-semibold text-ink";

function Item({ icon: Icon, label, active }: { icon: LucideIcon; label: string; active?: boolean }) {
  return (
    <>
      {/* Active: a Coral Soft tile behind the icon plus a bolder label, so state is not colour alone. */}
      <span
        className={cn(
          "grid h-7.5 w-12 place-items-center rounded-sm transition-colors duration-180",
          active && "bg-coral-soft",
        )}
      >
        <Icon className="size-5.5" strokeWidth={active ? 2.25 : 1.75} />
      </span>
      <span className={cn(active && "font-extrabold")}>{label}</span>
    </>
  );
}

/** Mobile/tablet navigation (Design.md §11.4). Hidden from 1024px up, where the header nav takes over. */
export function BottomNav() {
  const pathname = usePathname();
  const { cartCount, setSearchOpen } = useStore();

  const links = [
    { label: "Home", href: "/", icon: House },
    { label: "Categories", href: "/#categories", icon: LayoutGrid },
    { label: "Shop", href: "/shop", icon: Store },
  ];

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-ink bg-cream pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-xl">
        {links.map((l) => {
          const active = l.href === pathname;
          return (
            <li key={l.href} className="flex min-w-0 flex-1">
              <Link href={l.href} aria-current={active ? "page" : undefined} className={itemClass}>
                <Item icon={l.icon} label={l.label} active={active} />
              </Link>
            </li>
          );
        })}
        <li className="flex min-w-0 flex-1">
          <button type="button" className={itemClass} onClick={() => setSearchOpen(true)}>
            <Item icon={Search} label="Search" />
          </button>
        </li>
        <li className="flex min-w-0 flex-1">
          <Link
            href="/cart"
            className={itemClass}
            aria-current={pathname === "/cart" ? "page" : undefined}
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <Item icon={ShoppingBag} label="Cart" active={pathname === "/cart"} />
            {cartCount > 0 && <CountBadge count={cartCount} className="top-1.5 right-[calc(50%-1.5rem)]" />}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
