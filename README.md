# wakemates-website

Marketing site for **WakeMates**, the social alarm clock.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components). Every route prerenders as static.
- React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com). Brand tokens live in `app/globals.css`.
- [Motion](https://motion.dev) (`motion/react`) for intro, in-view and scroll-linked animation
- `next/font` self-hosts Bricolage Grotesque (display) and Inter (body)
- pnpm

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build      # production build
```

## Deploy to Vercel

Live at https://wakemates-website.vercel.app. The Vercel project is connected to this GitHub repo, so every push to `main` deploys to production. `vercel.json` pins the framework preset to Next.js.

Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://www.wakematesapp.com`) once a custom domain is attached. Without it, canonical URLs, the sitemap and OG tags use Vercel's production URL.

## Layout

```
app/
  layout.tsx            fonts, metadata, shared header/footer, Motion config
  page.tsx              home: composes the sections
  about-us/page.tsx     mission + how it works
  globals.css           design tokens + component classes (.btn, .card, .tab-trig, …)
  icon.svg              favicon (the app icon)
  apple-icon.tsx        180×180 home-screen icon
  opengraph-image.tsx   generated 1200×630 social card
  robots.ts, sitemap.ts
components/
  site-header.tsx       sticky nav + scroll progress bar
  hero/                 headline, parallax sun, cursor tilt, ringing-alarm phone loop
  marquee.tsx           scrolling wake-up messages
  how-it-works.tsx      auto-advancing tabs + interactive phone mockups
  features.tsx          audio notes / stay synced / fire streaks cards
  manifesto.tsx         words that light up as you scroll
  waitlist.tsx          email form + rising sun
  site-footer.tsx
  ui/logo.tsx           vector app icon + its geometry (reuse for every sun)
  ui/                   icons, avatar, waveform, reveal
lib/
  site.ts               site URL, copy and links
  motion.ts             shared easing + reveal preset
  use-prefers-reduced-motion.ts
```

The look follows the app icon: white rounded-stroke line art (half-sun arc, rounded rays, voice waveform) on a golden-yellow → orange gradient. Build new suns from `components/ui/logo.tsx`, not new shapes.

Motion respects the OS "reduce motion" setting: `MotionConfig` handles the animations, and the scroll-linked effects check it themselves.

## To do

- **Waitlist signups aren't stored yet.** The form validates the email and shows a confirmation, but doesn't send it anywhere. Connect it in `components/waitlist.tsx`, for example with a server action that writes to your email or CRM provider.
- The social links in `lib/site.ts` point to each network's home page. Swap in the real profile URLs.
