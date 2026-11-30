"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useStore } from "@/components/store/store-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

import { AnnouncementBar } from "./announcement-bar";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

/**
 * Global header (Design.md §11.2). Solid Vanilla Cream with a hairline edge on every page; on the
 * homepage it starts transparent over the hero and turns solid once the hero is scrolled past.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { cartCount, setSearchOpen } = useStore();
  const [scrolledBeyondHero, setScrolledBeyondHero] = useState(false);

  useEffect(() => {
    // Off the homepage the header is always solid (see showSolidHeader), so there is nothing to track.
    if (!isHome) return;

    const checkScroll = () => {
      const hero = document.getElementById("hero");
      setScrolledBeyondHero(
        hero ? hero.getBoundingClientRect().bottom <= 80 : window.scrollY > window.innerHeight * 0.75,
      );
    };

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener("scroll", checkScroll);
  }, [isHome]);

  const showSolidHeader = !isHome || scrolledBeyondHero;

  return (
    <header
      className={cn(
        "top-0 z-40 w-full border-b transition-[background-color,border-color] duration-[240ms] ease-standard",
        isHome ? "fixed inset-x-0" : "sticky",
        showSolidHeader ? "border-line bg-cream" : "border-transparent bg-transparent",
      )}
    >
      <AnnouncementBar isVisible={showSolidHeader} isHome={isHome} />

      <div className="container-page flex h-(--header-h) items-center justify-between gap-4 sm:gap-6">
        <Logo className="h-10 lg:h-11" preload />

        {/* Laptop and up. Below 1024px the menu sheet and the bottom bar provide navigation. */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = item.href === pathname;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-11 items-center px-4 text-[0.9375rem] font-semibold text-ink",
                      "after:absolute after:inset-x-4 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral after:transition-transform after:duration-180 after:ease-standard hover:after:scale-x-100",
                      active && "after:scale-x-100 after:bg-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <Button variant="ghost" size="icon" aria-label="Search products" onClick={() => setSearchOpen(true)}>
            <Search className="size-5" />
          </Button>
          <CartLink count={cartCount} current={pathname === "/cart"} />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

/** Cart icon link with live count; shared by the desktop header and the mobile header row. */
export function CartLink({ count, current, size = "icon" }: { count: number; current: boolean; size?: "icon" }) {
  return (
    <Link
      href="/cart"
      aria-current={current ? "page" : undefined}
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      className={buttonVariants({ variant: "ghost", size, className: cn("relative", current && "bg-coral-soft") })}
    >
      <ShoppingBag className="size-5" />
      {count > 0 && <CountBadge count={count} />}
    </Link>
  );
}

export function CountBadge({ count, className }: { count: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-1 right-0.5 grid h-5 min-w-5 place-items-center rounded-full border-[1.5px] border-ink bg-coral px-1 text-micro font-extrabold text-ink tabular-nums",
        className,
      )}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
