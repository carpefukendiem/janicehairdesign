import { Star } from "lucide-react";
import { site } from "@/data/site";
import { SectionLabel } from "./SectionLabel";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-anchor bg-ivory pb-20 pt-10 sm:pb-24 lg:pb-28 lg:pt-14"
    >
      <div className="site-container">
        <div className="text-center">
          <SectionLabel>{site.testimonials.label}</SectionLabel>
          <h2
            id="testimonials-heading"
            className="section-heading mx-auto mt-3 max-w-3xl"
          >
            {site.testimonials.heading}
          </h2>
        </div>

        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.testimonials.items.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex min-h-[340px] flex-col rounded-2xl bg-cream p-7 shadow-card sm:p-8"
            >
              <span
                aria-hidden="true"
                className="h-12 font-serif text-7xl leading-none text-blush/65"
              >
                “
              </span>
              <blockquote className="mt-2 flex-1">
                <p className="font-serif text-lg leading-8 text-charcoal/85">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>

              <footer className="mt-7 flex items-center gap-3 border-t border-beige pt-5">
                <div
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-xs font-bold tracking-wider text-white"
                >
                  {testimonial.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold uppercase tracking-[0.08em] text-charcoal">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-charcoal/60">
                    {testimonial.location}
                  </p>
                </div>
                <div>
                  <span className="sr-only">
                    {site.testimonials.ratingText}
                  </span>
                  <div aria-hidden="true" className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="size-3.5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
