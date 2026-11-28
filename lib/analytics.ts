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

  if (href.startsWith("mailto:")) {
    trackEvent("contact_click", {
      method: "email",
      link_text: text,
      location,
    });
    return;
  }

  if (
    href.startsWith(site.appStoreUrl) ||
    href.includes("apps.apple.com")
  ) {
    trackEvent("cta_click", {
      destination: "app_store",
      link_text: text,
      link_url: href,
      location,
    });
    return;
  }

  if (
    href.startsWith(site.playStoreUrl) ||
    href.includes("play.google.com")
  ) {
    trackEvent("cta_click", {
      destination: "play_store",
      link_text: text,
      link_url: href,
      location,
    });
    return;
  }

  if (
    href.startsWith(site.providerPortalUrl) ||
    /\/login\/?$/.test(new URL(href, window.location.origin).pathname)
  ) {
    trackEvent("cta_click", {
      destination: "provider_portal",
      link_text: text,
      link_url: href,
      location,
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
    });
    return;
  }

  if (location === "header" && isSameOrigin(href)) {
    trackEvent("nav_click", {
      link_text: text,
      link_url: new URL(href).pathname,
      location: "header",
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
    });
  }
}
