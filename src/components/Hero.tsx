import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "./Button";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-ivory py-12 sm:py-16 lg:py-20"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 xl:gap-14">
        <div className="relative z-10 max-w-xl">
          <p className="font-script text-[2rem] leading-none text-blush sm:text-[2.35rem]">
            {site.hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-serif text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.045em] text-charcoal"
          >
            <span className="block">{site.hero.headline[0]}</span>
            <span className="block">{site.hero.headline[1]}</span>
            <span className="block text-blush">{site.hero.headline[2]}</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-charcoal/75 sm:text-lg sm:leading-8">
            {site.hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <Button href="#contact">{site.actions.consultation}</Button>
            <Button href="#services" variant="outline-gold">
              {site.actions.viewServices}
            </Button>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 size-28 rounded-full border border-gold/25"
          />
          <div className="relative aspect-[1.35/1] overflow-hidden rounded-2xl">
            <Image
              src={site.hero.image}
              alt={site.hero.alt}
              fill
              priority
              sizes="(max-width: 1023px) calc(100vw - 32px), 58vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
