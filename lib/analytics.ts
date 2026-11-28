import { site } from "@/lib/site";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? site.gaMeasurementId;

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "config" | "event" | "js" | "set",
      targetOrName: string | Date,
      params?: GtagParams,
    ) => void;
  }
}

/*
  GA4 event dictionary (custom events; mark conversions as Key events in Admin):

  page_view          — App Router navigations (via gtag config). Use path
                       sequences for exit / next-page.
  scroll_depth       — 25/50/75/90 once per page_path. Params: percent, page_path
  engaged_time       — Visible-time milestones (15/30/60/120s) and leave (≥10s).
                       Params: engagement_time_sec, page_path, reason
  section_view       — main > section enters viewport (≥50%). Once per index/path.
                       Params: section_index, page_path
  content_click      — Same-origin links in main/footer (not header nav).
                       Params: link_text, link_url, page_path, location
  nav_click          — Header same-origin nav. Params: link_text, link_url, location
  cta_click          — App Store / Play / provider portal (legacy + Explore filters).
                       Params: destination, conversion_type, platform?, link_*, location, page_path
  app_download       — Conversion-friendly App Store / Play click (Key event).
                       Params: platform (ios|android), link_*, location, page_path
  provider_portal    — Conversion-friendly portal click (Key event).
                       Params: link_*, location, page_path
  outbound_click     — Social / other external. Params: destination, link_*, location
  contact_click      — mailto. Params: method, link_text, location
  support_form_submit — Support form. Params: status (success|error)
*/

export function trackEvent(name: string, params?: GtagParams) {
  if (typeof window === "undefined" || !window.gtag || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag("event", name, params);
}

export function trackPageView(path: string) {
  if (typeof window === "undefined" || !window.gtag || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: path,
  });
}

export function currentPagePath() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

/** Scroll milestones: fire once per page_path per percent. */
export const SCROLL_DEPTH_MILESTONES = [25, 50, 75, 90] as const;

export function trackScrollDepth(percent: number, pagePath: string) {
  trackEvent("scroll_depth", {
    percent,
    page_path: pagePath,
  });
}

/** Engaged-time milestones (seconds of visible time) and leave threshold. */
export const ENGAGED_TIME_MILESTONES = [15, 30, 60, 120] as const;
export const ENGAGED_TIME_LEAVE_MIN_SEC = 10;

export function trackEngagedTime(
  seconds: number,
  pagePath: string,
  reason: "milestone" | "leave",
) {
  trackEvent("engaged_time", {
    engagement_time_sec: seconds,
    page_path: pagePath,
    reason,
  });
}

export function trackSectionView(sectionIndex: number, pagePath: string) {
  trackEvent("section_view", {
    section_index: sectionIndex,
    page_path: pagePath,
  });
}

function linkText(anchor: HTMLAnchorElement) {
  return (anchor.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
}

function clickLocation(anchor: HTMLAnchorElement): "header" | "footer" | "content" {
  if (anchor.closest("header")) return "header";
  if (anchor.closest("footer")) return "footer";
  return "content";
}

function isSameOrigin(href: string) {
  try {
    return new URL(href, window.location.origin).origin === window.location.origin;
  } catch {
    return false;
  }
}

/** Classify a link click into a small set of useful GA4 events. */
export function trackLinkClick(anchor: HTMLAnchorElement) {
  const href = anchor.href;
  if (!href || href.startsWith("javascript:")) return;

  const text = linkText(anchor);
  const location = clickLocation(anchor);
  const pagePath = currentPagePath();

  if (href.startsWith("mailto:")) {
    trackEvent("contact_click", {
      method: "email",
      link_text: text,
      location,
      page_path: pagePath,
    });
    return;
  }

  if (
    href.startsWith(site.appStoreUrl) ||
    href.includes("apps.apple.com")
  ) {
    trackEvent("cta_click", {
      destination: "app_store",
      conversion_type: "app_download",
      platform: "ios",
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    trackEvent("app_download", {
      platform: "ios",
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    return;
  }

  if (
    href.startsWith(site.playStoreUrl) ||
    href.includes("play.google.com")
  ) {
    trackEvent("cta_click", {
      destination: "play_store",
      conversion_type: "app_download",
      platform: "android",
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    trackEvent("app_download", {
      platform: "android",
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    return;
  }

  if (
    href.startsWith(site.providerPortalUrl) ||
    /\/login\/?$/.test(new URL(href, window.location.origin).pathname)
  ) {
    trackEvent("cta_click", {
      destination: "provider_portal",
      conversion_type: "provider_portal",
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    trackEvent("provider_portal", {
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    return;
  }

  const socialEntry = (
    Object.entries(site.social) as [keyof typeof site.social, string][]
  ).find(([, url]) => href.startsWith(url));
  if (socialEntry) {
    trackEvent("outbound_click", {
      destination: socialEntry[0],
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
    return;
  }

  if (location === "header" && isSameOrigin(href)) {
    trackEvent("nav_click", {
      link_text: text,
      link_url: new URL(href).pathname,
      location: "header",
      page_path: pagePath,
    });
    return;
  }

  if (isSameOrigin(href) && (location === "content" || location === "footer")) {
    trackEvent("content_click", {
      link_text: text,
      link_url: new URL(href).pathname + new URL(href).search + new URL(href).hash,
      location,
      page_path: pagePath,
    });
    return;
  }

  if (href.startsWith("http") && !isSameOrigin(href)) {
    let destination = "other";
    try {
      destination = new URL(href).hostname.replace(/^www\./, "");
    } catch {
      /* keep other */
    }
    trackEvent("outbound_click", {
      destination,
      link_text: text,
      link_url: href,
      location,
      page_path: pagePath,
    });
  }
}
