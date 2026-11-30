import Link from "next/link";

import { footerNav } from "@/config/navigation";

import { Logo } from "./logo";

/** Soft Black footer (Design.md §11.13); the logo's orange reads at 7.1:1 here. */
export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-cream">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12 lg:py-16">
        <div className="flex max-w-sm flex-col gap-4">
          <Logo className="h-12" />
          <p className="text-[0.9375rem] leading-relaxed text-subtle-dark">
            Spices, blends, superfoods and kitchen staples — selected in small batches and packed to
            preserve aroma and freshness.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:contents">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={`Footer ${group.title}`}>
              <h2 className="mb-3 font-sans text-sm font-extrabold text-cream">{group.title}</h2>
              <ul className="flex flex-col">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[0.9375rem] text-cream decoration-sun decoration-2 underline-offset-4 transition-colors hover:text-sun hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-page flex flex-col gap-1 py-5 text-meta text-subtle-dark sm:flex-row sm:justify-between">
          <p>© 2026 Homefills. All rights reserved.</p>
          <p>Demo storefront — not processing orders.</p>
        </div>
      </div>
    </footer>
  );
}
