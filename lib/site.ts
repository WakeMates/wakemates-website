/**
 * Canonical site URL, used for metadata, OG images, robots and sitemap.
 * Set NEXT_PUBLIC_SITE_URL once you have a custom domain; on Vercel it
 * falls back to the project's production URL automatically.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "WakeMates",
  tagline: "the social alarm clock",
  title: "WakeMates · wake up to your mates, not a siren",
  description:
    "Your friends leave voice notes on your alarm. The moment it goes off, you hear them instead of a beep. Start every morning with your squad, and with a smile.",
  aboutUrl: "https://www.wakematesapp.com/about-us",
  supportEmail: "support@wakematesapp.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "TikTok", href: "https://www.tiktok.com" },
    { label: "X", href: "https://www.x.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Facebook", href: "https://www.facebook.com" },
  ],
} as const;
