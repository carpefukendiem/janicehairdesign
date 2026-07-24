export type IconName =
  | "scissors"
  | "palette"
  | "sparkles"
  | "wind"
  | "heart"
  | "star"
  | "leaf";

export type Service = {
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: IconName;
};

export const site = {
  brand: "Janice Hair Design",
  nav: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  actions: {
    bookNow: "Book Now",
    consultation: "Book a Free Consultation",
    viewServices: "View Services",
    learnMore: "Learn More About Janice",
    appointment: "Book Your Appointment",
  },
  hero: {
    eyebrow: "Santa Barbara Hair Stylist",
    headline: [
      "Show Your Colors.",
      "Embrace Your Style.",
      "Love the Beautiful You.",
    ],
    description:
      "Personalized cuts, color, and styling designed to bring out your best—so you leave the salon feeling confident, radiant, and uniquely you.",
    image: "/images/hero-salon-interior-ocean-view.webp",
    alt: "Sunlit salon interior with an ocean view in Santa Barbara",
  },
  services: {
    label: "Featured Services",
    heading: "Expert Care. Beautiful Results.",
    items: [
      {
        title: "Women's Haircuts",
        description:
          "Custom cuts tailored to your face shape, texture, and lifestyle.",
        image: "/images/service-womens-haircuts.webp",
        alt: "Woman with a polished layered brunette haircut",
        icon: "scissors",
      },
      {
        title: "Hair Coloring & Highlights",
        description:
          "Dimensional color, highlights, and balayage that look effortlessly natural.",
        image: "/images/service-hair-color-highlights.webp",
        alt: "Dimensional blonde highlights with soft waves",
        icon: "palette",
      },
      {
        title: "Men's Haircuts",
        description:
          "Modern, clean cuts designed for a polished, confident look.",
        image: "/images/service-mens-haircuts.webp",
        alt: "Modern men's haircut with a clean fade",
        icon: "scissors",
      },
      {
        title: "Updos",
        description:
          "Elegant updos for weddings, events, and special occasions.",
        image: "/images/service-updos.webp",
        alt: "Elegant textured bridal updo",
        icon: "sparkles",
      },
      {
        title: "Blowdry",
        description:
          "Sleek, voluminous blowouts that elevate your everyday.",
        image: "/images/service-blowdry.webp",
        alt: "Smooth glossy brunette blowout",
        icon: "wind",
      },
    ] satisfies Service[],
  },
  about: {
    label: "About Janice",
    heading: "Your Hair. My Passion.",
    accent: "Over 20 years of creating confidence in Santa Barbara.",
    body: "I'm Janice, a passionate hairstylist dedicated to bringing out the most beautiful version of you. With over two decades of experience and continuing education in the latest techniques, I combine artistry with personal attention to create styles that fit your life and make you feel amazing every day.",
    image: "/images/lookbook-brunette-waves.webp",
    alt: "Brunette hairstyle with soft, glossy waves",
    values: [
      {
        title: "Personalized Experience",
        description: "Every service is tailored to you.",
        icon: "heart",
      },
      {
        title: "Expert Technique",
        description: "Advanced training, premium results.",
        icon: "star",
      },
      {
        title: "Healthy Hair Focused",
        description: "Beautiful color and cuts that protect your hair.",
        icon: "leaf",
      },
    ],
  },
  lookbook: {
    label: "The Lookbook",
    heading: "Inspiration for Every You.",
    images: [
      {
        src: "/images/lookbook-brunette-waves.webp",
        alt: "Glossy brunette waves",
      },
      {
        src: "/images/lookbook-blonde-waves.webp",
        alt: "Soft blonde waves",
      },
      {
        src: "/images/lookbook-layered-brunette.webp",
        alt: "Layered brunette haircut",
      },
      {
        src: "/images/lookbook-balayage-waves.webp",
        alt: "Dimensional balayage waves",
      },
      {
        src: "/images/lookbook-updo.webp",
        alt: "Textured formal updo",
      },
    ],
  },
  testimonials: {
    label: "Client Love",
    heading: "What My Clients Are Saying",
    ratingText: "Rated 5 out of 5 stars",
    items: [
      {
        quote:
          "Janice is a true artist! She listens, gives the best advice, and always leaves my hair looking better than I imagined. I wouldn't trust anyone else with my color.",
        name: "Michelle R.",
        location: "Santa Barbara, CA",
        initials: "MR",
      },
      {
        quote:
          "I've been seeing Janice for years. She's incredibly talented, warm, and truly cares about her clients. Every appointment feels like self-care.",
        name: "Karen L.",
        location: "Montecito, CA",
        initials: "KL",
      },
      {
        quote:
          "Best men's haircut in Santa Barbara. Professional, easy to book, and always on point.",
        name: "James T.",
        location: "Santa Barbara, CA",
        initials: "JT",
      },
    ],
  },
  cta: {
    heading: "Ready for Your Best Hair?",
    description:
      "Let's create a look you'll love. Book your appointment today.",
  },
  footer: {
    tagline: [
      "Show Your Colors.",
      "Embrace Your Style.",
      "Love the Beautiful You.",
    ],
    contactLabel: "Contact",
    hoursLabel: "Hours",
    mapLabel: "Find the Salon",
    mapAction: "Open in Google Maps",
    appointmentNote: "By appointment only.",
    copyright: "© 2026 Janice Hair Design. All Rights Reserved.",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
  },
  contact: {
    phoneDisplay: "(805) 451-9551",
    phoneHref: "tel:+18054519551",
    // TODO: placeholder email — confirm real address with client before launch
    email: "hello@janicehairdesign.com",
    emailHref: "mailto:hello@janicehairdesign.com",
    address: "1819 Cliff Dr # B, Santa Barbara, CA 93109",
    mapHref:
      "https://maps.google.com/?q=1819+Cliff+Dr+%23+B,+Santa+Barbara,+CA+93109",
  },
  hours: [
    { days: "Tuesday", time: "9:00am – 6:00pm" },
    { days: "Wednesday", time: "9:00am – 6:00pm" },
    { days: "Thursday", time: "9:00am – 7:00pm" },
    { days: "Friday", time: "9:00am – 6:00pm" },
    { days: "Saturday", time: "9:00am – 4:00pm" },
    { days: "Sunday & Monday", time: "Closed" },
  ],
  social: ["Instagram", "Facebook", "Pinterest", "Yelp"],
} as const;
