"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { nav, site, type NavItem } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* Squarespace draws the active underline as a 1px background line. */
const navLinkClass =
  "inline-block py-[0.1em] text-body font-light lowercase bg-no-repeat";

function activeStyle(active: boolean) {
  return active
    ? {
        backgroundImage: "linear-gradient(#fff, #fff)",
        backgroundSize: "100% 1px",
        backgroundPosition: "0 calc(100% - 0.1em)",
      }
    : undefined;
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  if ("href" in item) {
    const active = isActive(pathname, item.href);
    return (
      <Link
        href={item.href}
        className={navLinkClass}
        style={activeStyle(active)}
      >
        {item.label}
      </Link>
    );
  }

  const childActive = item.children.some((c) => isActive(pathname, c.href));

  return (
    <div className="group relative">
      <button
        type="button"
        className={`${navLinkClass} cursor-pointer border-0 bg-transparent p-0`}
        style={activeStyle(childActive)}
        aria-haspopup="menu"
      >
        {item.label}
      </button>
      <div className="invisible absolute right-0 top-full z-50 min-w-[200px] bg-black px-4 py-2 text-right opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {item.children.map((child) => (
          <div key={child.href}>
            <Link
              href={child.href}
              {...(child.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex whitespace-nowrap py-[0.1em] lowercase text-[16px] font-light leading-[1.3] bg-no-repeat"
              style={activeStyle(isActive(pathname, child.href))}
            >
              {child.label}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Squarespace folder arrow (22×22 viewBox, 0.5px stroke) */
function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 22 22"
      aria-hidden
      className="h-[1em] w-[1em] shrink-0"
      style={{
        marginLeft: flip ? 0 : "0.15em",
        marginRight: flip ? "0.15em" : 0,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeLinecap="square"
    >
      <path d="M7.5 2.5l8.5 8.5-8.5 8.5" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setExpanded(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-40 text-white">
      <div
        className="flex items-center justify-between"
        style={{ padding: "var(--header-pad-y) var(--header-pad-x)" }}
      >
        <Link
          href="/"
          className="relative z-50 whitespace-nowrap font-display text-logo"
          data-reveal="slide"
        >
          {site.name}
        </Link>

        {/* Desktop nav (Squarespace switches at 1024px) */}
        <div className="hidden items-center lg:flex">
          <nav className="flex items-center">
            {nav.map((item, i) => (
              <div
                key={item.label}
                data-reveal="slide"
                style={{ marginLeft: i === 0 ? 0 : "1vw" }}
              >
                <DesktopItem item={item} pathname={pathname} />
              </div>
            ))}
          </nav>
          <span data-reveal="slide" style={{ marginLeft: "1.5vw" }}>
            <Button href={site.appStoreUrl} size="header">
              download
            </Button>
          </span>
        </div>

        {/* Squarespace burger: two 35px × 1px lines, 11px apart */}
        <button
          type="button"
          data-reveal="slide"
          className="relative z-50 flex h-[37px] w-[47px] cursor-pointer items-center justify-center border-0 bg-transparent p-0 lg:hidden"
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-[35px] w-[35px]">
            <span
              className="absolute left-0 h-px w-[35px] bg-white transition-transform duration-200"
              style={{
                top: 11,
                transform: open ? "translateY(5.5px) rotate(45deg)" : undefined,
              }}
            />
            <span
              className="absolute left-0 h-px w-[35px] bg-white transition-transform duration-200"
              style={{
                top: 22,
                transform: open
                  ? "translateY(-5.5px) rotate(-45deg)"
                  : undefined,
              }}
            />
          </span>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-black pt-header lg:hidden"
        >
          <nav className="flex flex-1 flex-col justify-center overflow-y-auto text-center">
            {(() => {
              const folder = nav.find(
                (item) => !("href" in item) && item.label === expanded,
              );
              if (folder && !("href" in folder)) {
                return (
                  <div>
                    <div>
                      <button
                        type="button"
                        className="mobile-menu-item cursor-pointer border-0 bg-transparent px-[10px]"
                        onClick={() => setExpanded(null)}
                      >
                        <Chevron flip />
                        back
                      </button>
                    </div>
                    {folder.children.map((child) => (
                      <div key={child.href}>
                        <Link
                          href={child.href}
                          {...(child.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="mobile-menu-item"
                        >
                          {child.label}
                        </Link>
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <div>
                  {nav.map((item) => (
                    <div key={item.label}>
                      {"href" in item ? (
                        <Link href={item.href} className="mobile-menu-item">
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="mobile-menu-item cursor-pointer border-0 bg-transparent p-0"
                          onClick={() => setExpanded(item.label)}
                        >
                          {item.label}
                          <Chevron />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}
          </nav>
          <div className="text-center">
            <Button
              href={site.appStoreUrl}
              size="header"
              style={
                {
                  "--fs": "1.2rem",
                  minWidth: 210,
                  margin: "15px 6vw 6vw",
                } as React.CSSProperties
              }
            >
              download
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
