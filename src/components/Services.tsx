import Image from "next/image";
import {
  Palette,
  Scissors,
  Sparkles,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { site, type IconName } from "@/data/site";
import { SectionLabel } from "./SectionLabel";

const icons: Partial<Record<IconName, LucideIcon>> = {
  scissors: Scissors,
  palette: Palette,
  sparkles: Sparkles,
  wind: Wind,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-anchor bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="site-container">
        <div className="text-center">
          <SectionLabel>{site.services.label}</SectionLabel>
          <h2
            id="services-heading"
            className="section-heading mx-auto mt-3 max-w-2xl"
          >
            {site.services.heading}
          </h2>
        </div>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {site.services.items.map((service) => {
            const Icon = icons[service.icon] ?? Sparkles;

            return (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl bg-cream shadow-card"
              >
                <div className="relative aspect-[1.08/1] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="px-5 pb-6 pt-5">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-6 text-gold"
                  />
                  <h3 className="mt-3 font-serif text-xl leading-tight text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-charcoal/68">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
