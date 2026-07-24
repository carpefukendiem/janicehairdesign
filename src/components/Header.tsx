import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "./Button";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-beige/80 bg-cream/95 backdrop-blur-sm">
      <div className="site-container relative flex h-[82px] items-center justify-between gap-5 lg:h-[94px]">
        <a href="#top" aria-label="Janice Hair Design home" className="shrink-0">
          <Image
            src="/images/logo-janice-hair-design-header.svg"
            alt="Janice Hair Design"
            width={420}
            height={180}
            className="h-auto w-[170px] sm:w-[190px] lg:w-[205px]"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link py-3 text-[0.73rem] font-semibold uppercase tracking-[0.11em] text-charcoal"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href="#contact" variant="primary-gold">
            {site.actions.bookNow}
          </Button>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
