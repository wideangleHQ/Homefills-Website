import Image from "next/image";
import Link from "next/link";

import desktopHeroBanner from "@/assets/Images/Hero Banner.png";
import mobileHeroBanner from "@/assets/Images/Mobile Hero Banner.png";
import { buttonVariants } from "@/components/ui/button";

/**
 * Homepage hero: the full-bleed Homefills spice photograph (portrait art on phones, landscape from
 * 640px), one display headline in the empty wall above the packs and one primary action.
 * The header sits transparent over it until the hero is scrolled past.
 */
export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex h-[calc(100svh-var(--bottom-nav-h)-env(safe-area-inset-bottom,0px))] w-full flex-col justify-between overflow-hidden bg-cream pt-24 pb-3 min-[375px]:pt-28 sm:h-auto sm:min-h-svh sm:pt-32 sm:pb-6 lg:pt-[clamp(6rem,13.33svh,9rem)] lg:pb-8"
    >
      <div className="pointer-events-none absolute inset-0 z-0 sm:hidden">
        <Image
          src={mobileHeroBanner}
          alt="Homefills Kali Mirch, Lal Mirch and Dhania pouches with whole spices"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 hidden sm:block">
        <Image
          src={desktopHeroBanner}
          alt="Homefills Kali Mirch, Lal Mirch and Dhania pouches with whole spices"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom select-none"
        />
      </div>

      <div className="container-page relative z-10 flex flex-col items-center text-center">
        <h1 id="hero-title" className="max-w-[18ch] text-display font-extrabold sm:max-w-none">
          <span className="block sm:inline">Pure Ingredients.</span>{" "}
          <span className="block sm:inline">Honest Goodness.</span>
        </h1>

        {/* Phones: the action sits right under the headline, clear of the packs. */}
        <Link href="/shop" className={buttonVariants({ className: "mt-5 sm:hidden" })}>
          Explore collection
        </Link>
      </div>

      <div className="flex-1" aria-hidden />

      <div className="container-page relative z-10 hidden justify-center sm:flex">
        <Link href="/shop" className={buttonVariants({ size: "lg" })}>
          Explore collection
        </Link>
      </div>
    </section>
  );
}
