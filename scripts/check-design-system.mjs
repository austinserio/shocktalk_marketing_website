#!/usr/bin/env node
/*
  Design-system guard for pages: `npm run check:design`.

  Everything under app/ (pages and any page-local components) must be built from
  the design system so it keeps
  parity with shocktalk.io. This fails on anything that bypasses it:
    - arbitrary Tailwind values        e.g. mt-[12px], text-[18px], w-[41%]
    - inline style props               style={{ … }}
    - raw colors                       #fff, rgb(…), hsl(…)
    - Tailwind type/colour utilities outside the theme
                                       text-lg, text-gray-500, bg-blue-600, leading-7,
                                       tracking-wide, font-serif …
  It also keeps navigation text lowercase: every menu label in lib/site.ts
  (`nav`, including dropdown items) and the visible text in
  components/Header.tsx, such as the mobile menu's "back" button.

  Measured one-off values belong inside components (components/), where they
  are encapsulated and documented. If a page needs something new, add a token
  to app/globals.css or a component to components/ui, then use that.
*/
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

const THEME_TEXT = new Set([
  "h2",
  "h3",
  "h4",
  "logo",
  "list-title",
  "list-heading",
  "body",
  "large",
  "small",
]);
const ALIGN = new Set(["left", "center", "right", "justify", "start", "end"]);
const COLORS = new Set([
  "accent",
  "muted",
  "background",
  "foreground",
  "white",
  "black",
  "transparent",
  "current",
  "inherit",
]);
const FONTS = new Set([
  "display",
  "sans",
  "light",
  "normal",
  "medium",
  "semibold",
  "bold",
]);

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return pages(p);
    return p.endsWith(".tsx") ? [p] : [];
  });
}

/* Class tokens from className="…", className={"…"} and className={`…`} */
function classTokens(src) {
  const out = [];
  const re = /className=(?:"([^"]*)"|\{\s*["'`]([^"'`]*)["'`]\s*\})/g;
  let m;
  while ((m = re.exec(src))) {
    const line = src.slice(0, m.index).split("\n").length;
    for (const t of (m[1] ?? m[2]).split(/\s+/).filter(Boolean))
      out.push({ t, line });
  }
  return out;
}

function checkClass(raw) {
  const t = raw.split(":").pop().replace(/^!/, "").replace(/!$/, "");
  if (t.includes("["))
    return "arbitrary value — use a theme token or a component";
  let m;
  if ((m = t.match(/^text-(.+)$/))) {
    const v = m[1].split("/")[0];
    if (
      !THEME_TEXT.has(v) &&
      !ALIGN.has(v) &&
      !COLORS.has(v) &&
      !["wrap", "nowrap", "balance", "pretty", "ellipsis", "clip"].includes(v)
    )
      return `text-${m[1]} is not a theme size/colour (use text-h2…text-small, text-accent/muted)`;
  }
  if (
    (m = t.match(
      /^(bg|border|ring|fill|stroke|outline|decoration|from|to|via|divide|accent|caret|shadow)-([a-z]+)(-\d+)?(\/\d+)?$/,
    ))
  ) {
    const [, util, name, shade] = m;
    const nonColor = [
      "none",
      "solid",
      "dashed",
      "dotted",
      "double",
      "hidden",
      "x",
      "y",
      "t",
      "b",
      "l",
      "r",
      "s",
      "e",
      "inset",
      "cover",
      "contain",
      "center",
      "top",
      "bottom",
      "left",
      "right",
      "fixed",
      "local",
      "scroll",
      "repeat",
      "clip",
      "origin",
      "auto",
      "sm",
      "md",
      "lg",
      "xl",
      "no",
    ];
    if (shade || (!COLORS.has(name) && !nonColor.includes(name)))
      return `${util}-${name}${shade ?? ""} is not a theme colour (use accent, muted, black, white)`;
  }
  if (/^(leading|tracking)-/.test(t))
    return "line-height/tracking come with the text-* token";
  if ((m = t.match(/^font-(.+)$/)) && !FONTS.has(m[1]))
    return `font-${m[1]} is not part of the system (font-display / font-sans)`;
  return null;
}

let problems = 0;
for (const file of pages(join(ROOT, "app"))) {
  const src = readFileSync(file, "utf8");
  const rel = relative(ROOT, file);
  const report = (line, msg) => {
    problems++;
    console.log(`${rel}:${line}  ${msg}`);
  };
  src.split("\n").forEach((l, i) => {
    if (/\bstyle=\{/.test(l))
      report(i + 1, "inline style — use tokens/components instead");
    if (/#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?)\(/.test(l) && !/href=/.test(l))
      report(i + 1, "raw colour — use a theme colour");
  });
  for (const { t, line } of classTokens(src)) {
    const msg = checkClass(t);
    if (msg) report(line, `"${t}": ${msg}`);
  }
}

/* Navigation text is always lowercase. */
{
  const siteTs = readFileSync(join(ROOT, "lib/site.ts"), "utf8");
  const start = siteTs.search(/export const nav\b/);
  const end = siteTs.indexOf("\n];", start);
  if (start >= 0 && end > start) {
    const firstLine = siteTs.slice(0, start).split("\n").length;
    siteTs
      .slice(start, end)
      .split("\n")
      .forEach((l, i) => {
        const m = l.match(/label:\s*["'`]([^"'`]+)["'`]/);
        if (m && m[1] !== m[1].toLowerCase()) {
          problems++;
          console.log(`lib/site.ts:${firstLine + i}  menu label "${m[1]}" must be lowercase`);
        }
      });
  }
  const header = readFileSync(join(ROOT, "components/Header.tsx"), "utf8");
  header.split("\n").forEach((l, i) => {
    // JSX text on its own line, or between tags on one line (attributes like aria-label aren't shown).
    const text = l.match(/^\s*([A-Za-z][A-Za-z '’&-]*)$/)?.[1] ?? l.match(/>\s*([A-Za-z][A-Za-z '’&-]*?)\s*</)?.[1];
    if (text && /[A-Z]/.test(text) && !/^(?:return|const|let|if|else|export|import|function)\b/.test(text)) {
      problems++;
      console.log(`components/Header.tsx:${i + 1}  navigation text "${text.trim()}" must be lowercase`);
    }
  });
}

if (problems) {
  console.log(`\n✗ ${problems} design-system violation(s)`);
  process.exit(1);
}
console.log("✓ app/ uses only design-system tokens and components");
