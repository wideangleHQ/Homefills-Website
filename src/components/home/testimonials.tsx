import { Reveal } from "@/components/reveal";
import { testimonials } from "@/data/testimonials";

import { TestimonialCarousel } from "./testimonial-carousel";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="section-y bg-lavender">
      <div className="container-page">
        <Reveal className="mb-8 flex max-w-2xl flex-col gap-2.5 md:mb-12">
          <p className="eyebrow text-ink">Loved by our customers</p>
          <h2 id="testimonials-title" className="max-w-[24ch] text-h2">
            Goodness That Finds Its Way Home.
          </h2>
          <p className="max-w-[60ch] text-lead text-ink">
            Every kitchen has a story. Here&rsquo;s what our customers have to say about making Homefills a part
            of theirs.
          </p>
        </Reveal>

        {testimonials.length > 0 ? (
          <Reveal>
            <TestimonialCarousel items={testimonials} />
            {testimonials.some((t) => t.demo) && (
              <p className="mt-4 text-meta font-medium text-ink">
                Sample testimonials shown for demonstration. Real customer reviews will replace them.
              </p>
            )}
          </Reveal>
        ) : (
          // Honest empty state: no quotes are shown until genuine ones are added to data/testimonials.ts.
          <p className="max-w-xl rounded-lg edge-hair bg-white p-6 text-ink shadow-clay-sm">
            Customer testimonials will appear here once Homefills shares verified reviews.
          </p>
        )}
      </div>
    </section>
  );
}
