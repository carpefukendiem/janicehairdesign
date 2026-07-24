import Image from "next/image";
import { site } from "@/data/site";
import { SectionLabel } from "./SectionLabel";

export function Lookbook() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section-anchor bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="site-container">
        <div className="xl:grid xl:grid-cols-[250px_1fr] xl:items-end xl:gap-8">
          <div className="mb-9 xl:mb-0 xl:pb-3">
            <SectionLabel>{site.lookbook.label}</SectionLabel>
            <h2 id="gallery-heading" className="section-heading mt-3">
              {site.lookbook.heading}
            </h2>
          </div>

          <div className="lookbook-scroll -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 xl:mx-0 xl:grid xl:grid-cols-5 xl:overflow-visible xl:px-0 xl:pb-0">
            {site.lookbook.images.map((image) => (
              <div
                key={image.src}
                className="relative aspect-[0.82/1] w-[72vw] max-w-[285px] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-[42vw] xl:w-auto"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 639px) 72vw, (max-width: 1279px) 42vw, 185px"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
