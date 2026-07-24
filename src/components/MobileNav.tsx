"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "./Button";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="grid size-11 place-items-center rounded-full text-charcoal transition-colors hover:bg-ivory"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-t border-beige bg-cream px-4 pb-6 pt-3 shadow-[0_18px_50px_rgba(42,38,35,0.08)]"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-beige/70">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block py-3.5 font-semibold text-charcoal transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href="#contact"
            variant="primary-gold"
            className="mt-5 w-full"
            onClick={closeMenu}
          >
            {site.actions.bookNow}
          </Button>
        </nav>
      </div>
    </div>
  );
}
