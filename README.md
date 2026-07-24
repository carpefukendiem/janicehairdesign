# Janice Hair Design

A production-ready marketing website for Janice Hair Design, an independent
hair stylist in Santa Barbara, California. The site is built with Next.js,
TypeScript, Tailwind CSS, and a minimal client-side mobile navigation island.
All pages are statically rendered.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
npm run lint
npm run build
```

## Assets

Client-provided photos and logos live in `public/images`. WebP photos are used
on the page, while JPG files remain available as source fallbacks. The fonts
are official Google Fonts files, subset and self-hosted through `next/font` to
keep rendering fast and reliable.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the detected framework preset set to **Next.js**.
3. Keep the default build and output settings.
4. Select **Deploy**.

The site works on Vercel's free Hobby plan and has no paid services or backend
dependencies.

## Needs final confirmation

- Real email address (currently `hello@janicehairdesign.com`)
- Booking URL (appointment CTAs currently lead to the contact section)
- Instagram, Facebook, Pinterest, and Yelp URLs
- Privacy Policy and Terms & Conditions pages
- A real portrait of Janice (the current image is a lookbook stand-in)
- Whether the client prefers a free Google Maps embed or the current map link
