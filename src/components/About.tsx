import Image from "next/image";
import { Heart, Leaf, Star, type LucideIcon } from "lucide-react";
import { site, type IconName } from "@/data/site";
import { Button } from "./Button";
import { SectionLabel } from "./SectionLabel";

const icons: Partial<Record<IconName, LucideIcon>> = {
  heart: Heart,
  star: Star,
  leaf: Leaf,
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-anchor bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 xl:gap-24">
        <div className="relative mx-auto w-full max-w-[530px] lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 size-24 rounded-full border border-gold/30"
          />
          <div className="relative aspect-[4/4.45] overflow-hidden rounded-2xl">
            {/* TODO: replace with real portrait of Janice — awaiting client asset */}
            <Image
              src={site.about.image}
              alt={site.about.alt}
              fill
              sizes="(max-width: 1023px) calc(100vw - 32px), 43vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div>
          <SectionLabel>{site.about.label}</SectionLabel>
          <h2 id="about-heading" className="section-heading mt-3">
            {site.about.heading}
          </h2>
          <p className="mt-5 max-w-xl font-script text-[2rem] leading-[1.25] text-blush sm:text-[2.25rem]">
            {site.about.accent}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/72">
            {site.about.body}
          </p>

          <div className="mt-8 grid border-y border-beige md:grid-cols-3">
            {site.about.values.map((value, index) => {
              const Icon = icons[value.icon] ?? Heart;
              return (
                <div
                  key={value.title}
                  className={`py-5 md:px-5 ${
                    index > 0
                      ? "border-t border-beige md:border-l md:border-t-0"
                      : "md:pl-0"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-6 text-gold"
                  />
                  <h3 className="mt-2 text-sm font-bold text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-charcoal/62">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* TODO: link to /about page when built */}
          <Button href="#about" variant="outline-gold" className="mt-8">
            {site.actions.learnMore}
          </Button>
        </div>
      </div>
    </section>
  );
}
