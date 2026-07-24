import Image from "next/image";
import {
  Camera,
  MapPin,
  MessageCircle,
  Pin,
  Users,
} from "lucide-react";
import { site } from "@/data/site";
import { Button } from "./Button";

const socialIcons = [Camera, Users, Pin, MessageCircle];

export function Footer() {
  return (
    <>
      <footer
        id="contact"
        className="section-anchor bg-footer-dark pb-24 pt-16 text-[#F7EDDF] md:pb-8 lg:pt-20"
      >
        <div className="site-container">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1.15fr_1fr] lg:gap-9">
            <div>
              <a href="#top" aria-label="Janice Hair Design home">
                <Image
                  src="/images/logo-janice-hair-design-footer.svg"
                  alt="Janice Hair Design"
                  width={420}
                  height={180}
                  className="h-auto w-[220px]"
                />
              </a>
              <p className="mt-5 font-serif text-lg leading-7 text-[#F2DEC1]">
                {site.footer.tagline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <div className="mt-6 flex gap-2">
                {site.social.map((label, index) => {
                  const Icon = socialIcons[index];
                  return (
                    /* TODO: replace placeholder with real social URL */
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-full border border-footer-gold/35 text-footer-gold transition-colors hover:border-footer-gold hover:bg-footer-gold hover:text-footer-dark"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="footer-heading">{site.footer.contactLabel}</h2>
              <address className="mt-5 space-y-4 text-sm not-italic leading-6 text-[#E5D7C5]">
                <p>{site.contact.address}</p>
                <p>
                  <a
                    href={site.contact.phoneHref}
                    className="transition-colors hover:text-footer-gold"
                  >
                    {site.contact.phoneDisplay}
                  </a>
                </p>
                <p className="break-all">
                  <a
                    href={site.contact.emailHref}
                    className="transition-colors hover:text-footer-gold"
                  >
                    {site.contact.email}
                  </a>
                </p>
              </address>
            </div>

            <div>
              <h2 className="footer-heading">{site.footer.hoursLabel}</h2>
              <table className="mt-4 w-full text-sm text-[#E5D7C5]">
                <tbody>
                  {site.hours.map((row) => (
                    <tr key={row.days}>
                      <th className="py-1.5 pr-3 text-left font-normal">
                        {row.days}
                      </th>
                      <td className="py-1.5 text-right">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs uppercase tracking-[0.13em] text-footer-gold">
                {site.footer.appointmentNote}
              </p>
            </div>

            <div>
              <h2 className="footer-heading">{site.footer.mapLabel}</h2>
              <a
                href={site.contact.mapHref}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex min-h-48 flex-col items-center justify-center rounded-2xl border border-footer-gold/35 bg-white/[0.03] p-5 text-center transition-colors hover:border-footer-gold hover:bg-white/[0.06]"
              >
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-8 text-footer-gold"
                />
                <span className="mt-3 text-sm leading-6 text-[#E5D7C5]">
                  {site.contact.address}
                </span>
                <span className="mt-3 text-xs font-bold uppercase tracking-[0.13em] text-footer-gold">
                  {site.footer.mapAction}
                </span>
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-[#CDBFAA] sm:flex-row sm:items-center sm:justify-between">
            <p>{site.footer.copyright}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {/* TODO: replace with real privacy page URL */}
              <a href="#" className="transition-colors hover:text-footer-gold">
                {site.footer.privacy}
              </a>
              {/* TODO: replace with real terms page URL */}
              <a href="#" className="transition-colors hover:text-footer-gold">
                {site.footer.terms}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-beige bg-cream px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
        <Button href="#contact" variant="primary-gold" className="h-12 w-full">
          {site.actions.bookNow}
        </Button>
      </div>
    </>
  );
}
