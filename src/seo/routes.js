// Single source of truth for every indexable page.
// Used by: App.jsx (per-page <head>), scripts/prerender.mjs (static HTML + sitemap.xml).
// Plain JS (no JSX) so Node can import it directly at build time.

export const SITE_URL = "https://m2mdfw.com";
export const SITE_NAME = "Made 2 Move Sports Medicine & Physical Therapy";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const routes = [
  {
    path: "/",
    title: "Made 2 Move | Sports Physical Therapy in Dallas-Fort Worth",
    description:
      "Concierge sports medicine and physical therapy in Dallas-Fort Worth. One-on-one injury rehab, dry needling and recovery at your home or our Dallas clinic.",
    priority: 1.0,
    changefreq: "weekly",
    images: [{ loc: "/og-image.jpg", title: "Made 2 Move physical therapists in Dallas" }],
  },
  {
    path: "/services",
    title: "PT, Recovery & Injury Prevention Services in DFW | Made 2 Move",
    description:
      "Sports physical therapy, athletic recovery (dry needling, cupping, Normatec) and injury prevention in Dallas-Fort Worth. Mobile concierge or in-clinic.",
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/about",
    title: "About Dr. Natalie Valdez, PT, DPT | Made 2 Move DFW",
    description:
      "Meet Dr. Natalie Valdez, PT, DPT, SMTC, CSCS, founder of Made 2 Move Sports Medicine. A Dallas native trusted by pro, college and high school athletes.",
    priority: 0.8,
    changefreq: "monthly",
    images: [{ loc: "/natalie.webp", title: "Dr. Natalie Valdez, PT, DPT, founder of Made 2 Move" }],
  },
  {
    path: "/faq",
    title: "Physical Therapy FAQ: Insurance & Referrals | Made 2 Move DFW",
    description:
      "Do you take insurance? Do I need a referral? Where are you located? Answers to common questions about Made 2 Move physical therapy in Dallas-Fort Worth.",
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Made 2 Move DFW",
    description:
      "How Made 2 Move Sports Medicine & Physical Therapy collects, uses and protects your personal information.",
    priority: 0.2,
    changefreq: "yearly",
  },
];

export const NOT_FOUND = {
  path: "/404",
  title: "Page Not Found | Made 2 Move DFW",
  description: "The page you are looking for could not be found.",
  noindex: true,
};

export const getRoute = (path) => routes.find((r) => r.path === path);
export const absoluteUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
