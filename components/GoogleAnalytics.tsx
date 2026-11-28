"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  ENGAGED_TIME_LEAVE_MIN_SEC,
  ENGAGED_TIME_MILESTONES,
  GA_MEASUREMENT_ID,
  SCROLL_DEPTH_MILESTONES,
  trackEngagedTime,
  trackLinkClick,
  trackPageView,
  trackScrollDepth,
  trackSectionView,
} from "@/lib/analytics";

/*
  GA4 loader + App Router page_view on client navigations.
  Click tracking is delegated so Buttons, Header/Footer links, and RichText
  HTML all report through the same classifiers in lib/analytics.ts.
  Engagement (scroll depth, engaged time, section views) resets each path.
*/
function AnalyticsBehaviors() {
  const pathname = usePathname();
  const engagedMsRef = useRef(0);
  const engagedTickRef = useRef<number | null>(null);
  const engagedVisibleRef = useRef(false);
  const scrollFiredRef = useRef(new Set<number>());
  const timeFiredRef = useRef(new Set<number>());
  const sectionsFiredRef = useRef(new Set<number>());

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      trackLinkClick(anchor);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Scroll depth, engaged time, and section interest — reset per page_path.
  useEffect(() => {
    scrollFiredRef.current = new Set();
    timeFiredRef.current = new Set();
    sectionsFiredRef.current = new Set();
    engagedMsRef.current = 0;
    engagedVisibleRef.current = false;

    function pagePath() {
      return pathname || "/";
    }

    function scrollPercent() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 100;
      return Math.min(100, Math.round((window.scrollY / scrollable) * 100));
    }

    function checkScroll() {
      const percent = scrollPercent();
      for (const milestone of SCROLL_DEPTH_MILESTONES) {
        if (percent >= milestone && !scrollFiredRef.current.has(milestone)) {
          scrollFiredRef.current.add(milestone);
          trackScrollDepth(milestone, pagePath());
        }
      }
    }

    function flushEngagedMilestones() {
      const seconds = Math.floor(engagedMsRef.current / 1000);
      for (const milestone of ENGAGED_TIME_MILESTONES) {
        if (seconds >= milestone && !timeFiredRef.current.has(milestone)) {
          timeFiredRef.current.add(milestone);
          trackEngagedTime(milestone, pagePath(), "milestone");
        }
      }
    }

    function stopEngagedTick() {
      if (engagedTickRef.current != null) {
        window.clearInterval(engagedTickRef.current);
        engagedTickRef.current = null;
      }
    }

    function startEngagedTick() {
      if (engagedTickRef.current != null) return;
      engagedTickRef.current = window.setInterval(() => {
        engagedMsRef.current += 1000;
        flushEngagedMilestones();
      }, 1000);
    }

    function setEngagedVisible(visible: boolean) {
      if (visible === engagedVisibleRef.current) return;
      engagedVisibleRef.current = visible;
      if (visible && document.visibilityState === "visible") {
        startEngagedTick();
      } else {
        stopEngagedTick();
      }
    }

    let leaveSent = false;
    function sendLeaveEngaged() {
      if (leaveSent) return;
      leaveSent = true;
      stopEngagedTick();
      engagedVisibleRef.current = false;
      const seconds = Math.floor(engagedMsRef.current / 1000);
      if (seconds >= ENGAGED_TIME_LEAVE_MIN_SEC) {
        trackEngagedTime(seconds, pagePath(), "leave");
      }
    }

    function onVisibility() {
      if (document.visibilityState === "hidden") {
        setEngagedVisible(false);
      } else {
        setEngagedVisible(true);
      }
    }

    function onPageHide() {
      sendLeaveEngaged();
    }

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    setEngagedVisible(document.visibilityState === "visible");

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          if (!(el instanceof HTMLElement)) continue;
          const indexAttr = el.dataset.analyticsSection;
          if (indexAttr == null) continue;
          const index = Number(indexAttr);
          if (!Number.isFinite(index) || sectionsFiredRef.current.has(index)) {
            continue;
          }
          sectionsFiredRef.current.add(index);
          trackSectionView(index, pagePath());
        }
      },
      { threshold: 0.5 },
    );

    const sections = document.querySelectorAll("main > section, main > footer");
    sections.forEach((section, index) => {
      if (section instanceof HTMLElement) {
        section.dataset.analyticsSection = String(index);
        sectionObserver.observe(section);
      }
    });

    return () => {
      sendLeaveEngaged();
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      sectionObserver.disconnect();
    };
  }, [pathname]);

  return null;
}

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>
      <AnalyticsBehaviors />
    </>
  );
}
