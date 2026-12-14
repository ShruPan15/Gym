/**
 * Central business configuration.
 * Values wrapped in [brackets] are PLACEHOLDERS awaiting client confirmation.
 */
/** Public URL of the deployed site (with trailing slash). Override with NEXT_PUBLIC_SITE_URL. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shrupan15.github.io/Gym/";

export const site = {
  name: "Iron Harbor Fitness",
  shortName: "Iron Harbor",
  tagline: "Built for Strength. Designed for You.",
  description:
    "Train with purpose, build confidence and become your strongest self at Iron Harbor Fitness.",
  contact: {
    address: "[Street address], [City], [State ZIP]",
    phone: "[(000) 000-0000]",
    email: "[hello@ironharbor.example]",
  },
  hours: [
    { days: "Mon – Fri", time: "[5:00 AM – 10:00 PM]" },
    { days: "Saturday", time: "[7:00 AM – 8:00 PM]" },
    { days: "Sunday", time: "[8:00 AM – 6:00 PM]" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "TikTok", href: "#" },
  ],
  /** Toggle the small photo-direction notes shown on image placeholders. */
  showAssetNotes: true,
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Trainers", href: "/trainers" },
  { label: "Classes", href: "/classes" },
  { label: "Membership", href: "/membership" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
] as const;
