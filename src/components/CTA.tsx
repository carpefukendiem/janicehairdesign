import { Leaf } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "./Button";

export function CTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-rose px-4 py-16 text-center sm:py-20"
    >
      <Leaf
        aria-hidden="true"
        strokeWidth={0.7}
        className="absolute -left-16 top-1/2 size-56 -translate-y-1/2 -rotate-12 text-white/10 sm:size-72"
      />
      <div className="relative mx-auto max-w-3xl">
        <h2
          id="cta-heading"
          className="font-serif text-[clamp(2.35rem,4.5vw,3.7rem)] leading-tight tracking-[-0.025em] text-white"
        >
          {site.cta.heading}
        </h2>
        <p className="mt-4 text-base text-white/90 sm:text-lg">
          {site.cta.description}
        </p>
        {/* TODO: replace with booking URL when available */}
        <Button href="#contact" variant="primary-gold" className="mt-7">
          {site.actions.appointment}
        </Button>
      </div>
    </section>
  );
}
