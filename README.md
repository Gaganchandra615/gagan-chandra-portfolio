# Gagan Chandra — Personal Portfolio

A cinematic, luxury black-and-gold personal identity website for **Gagan Chandra**, B.Tech Student at **MVGR College of Engineering**, Andhra Pradesh, India. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **GSAP**, and optimized for Google Search and free deployment on **Vercel**.

## Editing Personal Details & Content

All personal information, interests, gallery items, journey timeline entries, and social links live in one central file:

- `src/data/profile.ts`

### Adding Photography, Videos & Projects
1. Place images inside `public/creative/` (e.g. `public/creative/sunset.jpg`).
2. Add or update an entry in `PROFILE.creativeWorks` inside `src/data/profile.ts` with `imageUrl: "/creative/sunset.jpg"` and an optional `externalUrl`.

### Adding Email or YouTube Later
Set environment variables in `.env.local` (or in Vercel Project Settings):
- `NEXT_PUBLIC_CONTACT_EMAIL` — your public contact email (optional)
- `NEXT_PUBLIC_YOUTUBE_URL` — your YouTube channel URL (optional)

## Google Search & Search Console Setup

This project includes:
- Semantic HTML & server-rendered personal details
- `Person` and `ProfilePage` JSON-LD structured data (`src/components/JsonLd.tsx`) with `sameAs` links to Instagram and LinkedIn
- Dynamic `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`)
- Canonical URL configuration via `NEXT_PUBLIC_SITE_URL`

To verify with **Google Search Console**:
1. Deploy to Vercel and copy your production URL.
2. Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://gaganchandra.vercel.app`).
3. In Google Search Console, choose **HTML tag** verification and copy the `content="..."` token.
4. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables and redeploy.
5. Submit `https://your-domain.vercel.app/sitemap.xml` in Search Console.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
