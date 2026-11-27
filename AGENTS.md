<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ShockTalk design system

This site is a pixel-level reproduction of the live Squarespace site **https://shocktalk.io**. Every size, gap and breakpoint below was measured from it. Keep new work inside this system so pages stay consistent with live.

## How sizing works

Squarespace scales type with the viewport, using `(scale − 1) × 1.2 × unit + 1rem`, where the unit is **1vw from 768px up and 1vh on phones**. Section padding scales with **vmax**. The raw values live as CSS variables at the top of `app/globals.css`. Breakpoints are Tailwind's `md` (768px, the phone → tablet/desktop layout switch) and `lg` (1024px, the mobile → desktop header switch).

**Fonts:** Poppins Light (300) is the body font. The display font on live is Adobe's **futura-pt**; here it's **Jost**, which runs ~4.5% wide. The display text sizes therefore render Jost at 95.5% (`--jost-scale`) while keeping line-height and tracking at the nominal size. That reproduces futura-pt's widths and line breaks. Always use the display tokens below for Jost, never `font-display` with an arbitrary size.

## Tailwind tokens

| Utility | Use |
| --- | --- |
| `font-display text-h2` / `text-h3` / `text-h4` | Headings (or use `<Heading level>`) |
| `font-display text-logo` | The "ShockTalk" wordmark |
| `font-display text-list-title` · `text-list-heading` | List-section item titles · list-section title |
| `text-body` · `text-large` · `text-small` | Paragraphs: 16px, Squarespace "large", Squarespace "small" (all 1.8 line-height) |
| `text-accent` / `bg-accent` (#EDAA3C) · `text-muted` | Brand orange · grey link color |
| `px-gutter` | Site side gutter (3vw, 6vw on phones) |
| `py-section-sm` / `-md` / `-lg` / `-xl` | Section padding (3.3 / 6.6 / 10 / 20 × vmax) |
| `pt-header` | Clearance for the absolutely positioned header |
| `p-classic` / `-mx-classic` | 17px classic-layout block padding |
| `.link-muted` | Muted underlined link (as in the footer and rich text) |

> ⚠️ Tailwind v4 also generates `inline-<spacing>` and `block-<spacing>` utilities. Never name a spacing token after a display keyword (`block`, `flex`, `grid`, …): `--spacing-block` once made every `inline-block` element 17px wide.

## Components

All shared components are in `components/ui` (import from `@/components/ui`):

- **`<Section height first inset padding align background as id>`**: one Squarespace page section. Pages are stacks of these.
  - `height` sets the min-height: `small` 33vh, `medium` 66vh, `large` 100vh, or `auto`. It also picks the matching padding.
  - `first` clears the header; it goes on every page's first section.
  - `inset` adds the side gutters.
  - `background` takes `<BackgroundVideo/>`, `<YouTubeBackground/>` or `<BackgroundImage/>`.
- **`<ClassicLayout width="narrow|medium|wide" align>`** with **`<Block span start flush>`** and **`<Spacer>`**: Squarespace's classic 12-column layout. Content width is 50/75/100%, and columns stack below 768px.
  - `flush="top"` drops the desktop top padding of a first-row block.
  - `flush="y"` drops both vertical paddings, for single-row layouts.
- **`<Heading level={2|3|4} as>`**, **`<RichText html>`** (Squarespace text-block styling, including `sqsrte-large`/`sqsrte-small` classes, `data-indent` and links), **`<Button href size="small|medium|large|header" fill>`** (external links open in a new tab).
- **`ListSection`** (`components/ListSection.tsx`): the 3-column list section used on Team and Product Vision.
- **`FluidSection`** (`components/fluid`): renders Fluid Engine data. Its block content is text, image, button, accordion, marquee or the support form.

## Adding a page

1. Create `app/<route>/page.tsx` with `export const metadata = { title }`, and add it to `nav` or `footerLinks` in `lib/site.ts` if it should be linked.
2. Pick a layout per section:
   - **Free-form grid (most pages): Fluid Engine.** Build it with `fluidSection` + `place` from `lib/fluid.ts`. `app/how-it-works/page.tsx` is the worked example.
     - Columns are 1–24 on desktop and 1–8 on phones; rows are ≈29px at 1440px (24px on phones) and grow with their content.
     - `align` sets vertical alignment inside the cell; `bleed` spans gutter to gutter.
   - **Columned copy: `ClassicLayout`** (see `app/product-vision/page.tsx`).
   - **Cards with image + title + text: `ListSection`.**
3. The first section gets `first`. Put images in `public/images/`.
4. Text in `main` animates automatically. Give any other element that should animate in (images, button wrappers) `data-reveal="slide"`, or `"fade"`.
5. Run the parity/visual checks below at all five sizes.

```tsx
const section = fluidSection({
  height: "medium",
  blocks: [
    place(text("<h2>Title</h2>"), { desktop: { row: 1, col: 1, cols: 12, rows: 2 }, mobile: { row: 1, col: 1, cols: 8, rows: 2 } }),
    place(image("/images/ios-home.png", "App"), { desktop: { row: 1, col: 14, cols: 11, rows: 15, align: "center" }, mobile: { row: 4, col: 1, cols: 8, rows: 14 } }),
    place(button("download", site.appStoreUrl), { desktop: { row: 4, col: 1, cols: 4, rows: 2, align: "center" }, mobile: { row: 19, col: 1, cols: 8, rows: 2 } }),
  ],
});
export default function Page() { return <FluidSection first data={section} />; }
```

## Animations

`components/SiteAnimations.tsx` reproduces Squarespace's scroll-in animations:
- h1–h3 and `[data-reveal="slide"]` slide up 30% and fade in; paragraphs, h4 and `[data-reveal="fade"]` fade.
- Each animation takes 0.6s with `ease`. The delay is the element's position on the page × 0.6s ÷ the number of animated elements.
- Elements start when their section enters the viewport.

The CSS selectors in `globals.css` §5 must stay in sync with `REVEAL_SELECTOR`. Anything rendered after load (like accordion answers) must be excluded, or it would stay hidden.

## Content synced from the live site

`content/fluid/*.json` (pricing, support, legal pages) and `content/team.json` / `content/product-vision.json` are copied from shocktalk.io.

- `python3 scripts/squarespace/sync.py --check` reports whether live has changed.
- Run it without `--check` to re-pull.
- `--dump /path` prints a new live page's extraction, so you can port it.

Local tweaks the live HTML can't express live in `override()` in that script.

## Verifying parity

Open the same page on shocktalk.io and on the dev server at 375×812, 768×1024, 1024×768, 1440×900 and 1920×1080, then:

1. Paste `scripts/parity/page-heights.js` into each site's page. Page heights should match within 1px.
2. Paste `scripts/parity/layout.js` and compare: positions, sizes and type per element.
   - Live's contained images report the image box, while local ones report the whole cell.
   - Live's animations are settled automatically by the script.

Height alone isn't enough, so always compare layout too. If a background browser tab is hidden, its animations pause; bring it to the front when checking motion.

**Dev server notes:**
- Needs Node ≥ 20.
- `next dev` occasionally misses an edit to `app/globals.css`. Changing the file again (even adding a newline) forces a rebuild.
- Changes to `next.config.ts` restart the server.
