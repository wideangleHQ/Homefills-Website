import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { BottomNav } from "@/components/layout/bottom-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { QuickViewDialog } from "@/components/store/quick-view-dialog";
import { SearchDialog } from "@/components/store/search-dialog";
import { StoreProvider } from "@/components/store/store-provider";

import "./globals.css";

// Display face: the supplied TRT Structa Pro demo (personal-use licence; letters only). No
// generated fallback face, so its missing digits and punctuation fall through to Manrope.
const trt = localFont({
  variable: "--font-trt",
  display: "swap",
  adjustFontFallback: false,
  src: [
    { path: "../assets/fonts/trt-structa-pro-demo/TRTStructaProDemo-Bold.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/trt-structa-pro-demo/TRTStructaProDemo-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
});

const manrope = localFont({
  variable: "--font-manrope",
  display: "swap",
  src: [
    { path: "../assets/fonts/manrope (1)/manrope-regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/manrope (1)/manrope-medium.otf", weight: "500", style: "normal" },
    { path: "../assets/fonts/manrope (1)/manrope-semibold.otf", weight: "600", style: "normal" },
    { path: "../assets/fonts/manrope (1)/manrope-bold.otf", weight: "700", style: "normal" },
    { path: "../assets/fonts/manrope (1)/manrope-extrabold.otf", weight: "800", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Homefills — Spices, Blends & Superfoods",
    template: "%s · Homefills",
  },
  description:
    "Homefills spices, masala blends, superfoods and kitchen staples — selected in small batches and packed to preserve aroma and freshness.",
  applicationName: "Homefills",
  openGraph: {
    type: "website",
    siteName: "Homefills",
    title: "Homefills — Spices, Blends & Superfoods",
    description: "Trust of purity as mother & child. Explore the Homefills range of spices, blends and superfoods.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fef9ed",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${trt.variable} ${manrope.variable}`}>
      <body className="flex min-h-svh flex-col pb-[calc(var(--bottom-nav-h)+env(safe-area-inset-bottom))] lg:pb-0">
        <StoreProvider>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only z-50 rounded-sm edge-ui bg-coral px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <BottomNav />
            <QuickViewDialog />
            <SearchDialog />
          </SmoothScroll>
        </StoreProvider>
      </body>
    </html>
  );
}
