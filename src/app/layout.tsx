import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const playfair = localFont({
  src: "../fonts/PlayfairDisplay.woff2",
  variable: "--font-playfair",
  weight: "400 900",
  display: "swap",
});

const greatVibes = localFont({
  src: "../fonts/GreatVibes-Regular.woff2",
  variable: "--font-great-vibes",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://janicehairdesign.com"),
  title: "Janice Hair Design | Santa Barbara Hair Stylist",
  description:
    "Personalized haircuts, color, highlights, updos, and blowouts by Janice Hair Design in Santa Barbara, CA.",
  openGraph: {
    title: "Janice Hair Design | Santa Barbara Hair Stylist",
    description:
      "Personalized haircuts, color, highlights, updos, and blowouts by Janice Hair Design in Santa Barbara, CA.",
    url: "https://janicehairdesign.com",
    siteName: "Janice Hair Design",
    images: [
      {
        url: "/images/hero-salon-interior-ocean-view.jpg",
        width: 1400,
        height: 931,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Janice Hair Design",
  image:
    "https://janicehairdesign.com/images/hero-salon-interior-ocean-view.jpg",
  url: "https://janicehairdesign.com",
  telephone: "+18054519551",
  email: "hello@janicehairdesign.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1819 Cliff Dr # B",
    addressLocality: "Santa Barbara",
    addressRegion: "CA",
    postalCode: "93109",
    addressCountry: "US",
  },
  areaServed: ["Santa Barbara, CA", "Montecito, CA"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Thursday",
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "16:00",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        id="top"
        className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} min-h-screen bg-ivory font-sans text-charcoal antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
