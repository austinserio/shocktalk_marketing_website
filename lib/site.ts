export const site = {
  name: "ShockTalk",
  email: "connect@shocktalk.io",
  /** GA4 Measurement ID; override with NEXT_PUBLIC_GA_MEASUREMENT_ID if needed. */
  gaMeasurementId: "G-5PL21FMZ1F",
  appStoreUrl: "https://apps.apple.com/us/app/shocktalk/id6762379954",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.austinserio.shocktalkmobile&hl=en_US",
  providerPortalUrl: "https://shocktalk.io/login",
  social: {
    facebook: "https://www.facebook.com/shocktalkk",
    instagram: "https://www.instagram.com/shock.talk",
    linkedin: "https://www.linkedin.com/company/shock-talk/",
  },
} as const;

export type NavItem =
  | { label: string; href: string; external?: boolean }
  | { label: string; children: { label: string; href: string; external?: boolean }[] };

export const nav: NavItem[] = [
  { label: "welcome", href: "/" },
  {
    label: "about",
    children: [
      { label: "team", href: "/team" },
      { label: "product vision", href: "/product-vision" },
    ],
  },
  {
    label: "how it works",
    children: [
      { label: "for clients", href: "/how-it-works" },
      { label: "for providers", href: "/providers" },
      { label: "for clinics & tribal nations", href: "/clinics" },
    ],
  },
  { label: "pricing", href: "/pricing" },
  {
    label: "access",
    children: [
      { label: "provider portal", href: site.providerPortalUrl, external: true },
      { label: "app store", href: site.appStoreUrl, external: true },
      { label: "google play", href: site.playStoreUrl, external: true },
    ],
  },
];

export const footerLinks = [
  { label: "Privacy Policy", href: "/informed-consent" },
  { label: "Support", href: "/support" },
] as const;
