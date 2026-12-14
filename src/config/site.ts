/**
 * Site-wide facts in ONE place. Header, footer, metadata, schema, sitemap and
 * robots all read from here, so the business name / URL / contact details are never
 * typed twice. Fill in the real values before launch.
 */
export type NavItem = { label: string; href: string };

export type SiteConfig = {
  name: string;
  /** Default <title> for the home page (50–60 characters). */
  title: string;
  /** Default meta description (140–160 characters). */
  description: string;
  /** Production origin, no trailing slash. */
  url: string;
  lang: string;
  locale: string;
  contact: { phone?: string; email?: string; address?: string };
  socials: NavItem[];
  /** Who makes it: the product brand, its parent company and the build studio (footer credits). */
  company: { brand: NavItem; parent: NavItem; studio: NavItem };
  /** Legal pages (the SuperMIA policies cover ReviewBoost). */
  legal: NavItem[];
  nav: NavItem[];
  cta: NavItem;
  /** The ReviewBoost web app: log in or create an account. */
  app: NavItem;
  /** Static routes for sitemap.xml (dynamic routes add their own entries). */
  routes: string[];
  /** SuperMIA chat/voice widget embed (loaded in the root layout). */
  chatWidget: { botCode: string; src: string };
};

export const site: SiteConfig = {
  name: "ReviewBoost",
  title: "Google Review Software for Local Businesses | ReviewBoost",
  description:
    "Get more 5-star Google reviews, catch unhappy customers early and reply to every review in your voice. Policy-safe. Book a 15-minute demo.",
  /* Set NEXT_PUBLIC_SITE_URL to the live domain. On Vercel the production domain is used automatically. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://www.reviewboost.example"),
  lang: "en",
  locale: "en_US",
  contact: {
    phone: "",
    email: "",
    address: "",
  },
  socials: [],
  company: {
    brand: { label: "SuperMIA", href: "https://supermia.ai/" },
    parent: { label: "Botfinity Inc.", href: "https://botfinity.ai/" },
    studio: { label: "Softqube Technologies LLC", href: "https://softqubes.com/" },
  },
  legal: [
    { label: "Privacy Policy", href: "https://supermia.ai/privacy-policy/" },
    { label: "Terms and Conditions", href: "https://supermia.ai/terms/" },
  ],
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Dashboard", href: "/#dashboard" },
    { label: "Replies", href: "/#reply" },
    { label: "Competitors", href: "/#competitors" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: { label: "Book a demo", href: "https://supermia.ai/schedule-demo/" },
  app: { label: "Log in / Sign up", href: "https://app.reviewboost.supermia.ai/" },
  routes: ["/"],
  chatWidget: { botCode: "7TALM54", src: "https://alpha.supermia.ai/builder.js" },
};
