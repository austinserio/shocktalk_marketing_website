<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ShockTalk design system

This site is a pixel-level reproduction of the live Squarespace site **https://shocktalk.io**. Every size, gap and breakpoint below was measured from it. Keep new work inside this system so pages stay consistent with live.

**Start here:**
- **`/style-guide`** (`app/style-guide/page.tsx`, not linked and noindex) renders every token and component below. Copy from it.
- **`npm run check:design`** must pass. It scans every `.tsx` file under `app/`, so page-local components count too. It rejects anything that bypasses the system: arbitrary values like `mt-[12px]`, inline `style`, raw colors, or Tailwind sizes and colors outside the theme (`text-lg`, `text-gray-500`, `leading-7`, …). Measured one-off values belong inside a component, not in a page. If a page needs something new, add a token or a `components/ui` component first.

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
| `px-edge` / `pb-edge` | Fixed 3vw page edge at every width (list sections, the Product Vision hero bottom) |
| `py-section-sm` / `-md` / `-lg` / `-xl` | Section padding (3.3 / 6.6 / 10 / 20 × vmax) |
| `pt-header` | Clearance for the absolutely positioned header |
| `p-classic` / `-mx-classic` | 17px classic-layout block padding |
| `.link-muted` | Muted underlined link (as in the footer and rich text) |

> ⚠️ Tailwind v4 also generates `inline-<spacing>` and `block-<spacing>` utilities. Never name a spacing token after a display keyword (`block`, `flex`, `grid`, …): `--spacing-block` once made every `inline-block` element 17px wide.

## Components

All shared components are in `components/ui` (import from `@/components/ui`):

- **`<Section height first inset padding paddingTop paddingBottom align background as id>`**: one Squarespace page section. Pages are stacks of these.
  - `height` sets the min-height: `small` 33vh, `medium` 66vh, `large` 100vh, or `auto`. It also picks the matching padding.
    - `small`: short bands, like call-to-action strips, an FAQ beside a heading, or a one-row text section.
    - `medium`: the default for heroes and ordinary content sections.
    - `large`: full-screen heroes and long reading sections (Product Vision's story).
    - `auto`: only for sections that size themselves, such as list sections and the gallery reel.
  - `padding`, `paddingTop` and `paddingBottom` override it with `sm`/`md`/`lg`/`xl` (section units), `edge` (3vw) or `none`.
  - `first` clears the header; it goes on every page's first section.
  - `inset` adds the side gutters.
  - `background` takes `<BackgroundVideo/>`, `<YouTubeBackground/>` or `<BackgroundImage/>`.
- **`<ClassicLayout width="narrow|medium|wide" align>`** with **`<Block span start flush>`** and **`<Spacer>`**: Squarespace's classic 12-column layout. Content width is 50/75/100%, and columns stack below 768px.
  - `flush="top"` drops the desktop top padding of a first-row block.
  - `flush="y"` drops both vertical paddings, for single-row layouts.
- **Text:**
  - **`<Heading level={2|3|4} as>`** is a single heading.
  - **`<Prose>`** wraps JSX paragraphs and headings with Squarespace text-block spacing. Use it whenever a block has more than one paragraph: bare `<p>`s have no margins under Tailwind's reset.
  - **`<RichText html>`** does the same for HTML strings, including the `sqsrte-large`/`sqsrte-small` classes and `data-indent`.
  - Inside either one, plain `<h2>`–`<h4>` pick up the display styles, and `className="text-large"` / `"text-small"` set paragraph sizes.
- **`<Button href size="small|medium|large|header" fill>`**: external links open in a new tab.
- **`<Reveal as="slide|fade">`**: opts children into the scroll-in animation (see Animations).
- **`<Accordion items={[{ q, a }]}>`**: the FAQ accordion; `a` is rich-text HTML. It works in a classic `Block` or as a Fluid Engine block.
- **`<CtaBand heading action image>`**: the closing call-to-action band (background image, heading left, button right, stacked on phones). `action` is usually `<Button size="large">`.
- **`<ImageCard image title action imageSide>`** with paragraph children: the home-page card (image one side, caption the other, stacked on phones).
- **`<GalleryReel images height>`**: an edge-to-edge image strip at a fixed vh height, with the first image centred.
- **`<ListSection preset="profiles|cards" items title first>`** (`components/ListSection.tsx`): the 3-column list section. `profiles` is Team's portrait photos; `cards` is Product Vision's image/title/text/button cards. Individual measurements can be overridden as props.
- **`<Feature icon title>`** with one or two short paragraphs: a feature-grid item. Gold `IconDisc`, then an `h4` title, then the text, with the spacing built in. Put each in `<Block span={6}>` (2 × 2) or `<Block span={4}>` (3 across).
- **`<IconDisc icon size="md|sm">`**: a Font Awesome Free Solid glyph (`@fortawesome/free-solid-svg-icons`, e.g. `faPeopleGroup`) on the provider portal's gold disc: 56px round, gradient #F5C94B → #FFD700 → #F2A321, white 26px glyph. It's the same treatment the portal uses for group and event icons, so the site and the product match. Inline SVG, no icon font.
- **`<MacbookFrame label screenshot priority>`**: a realistic MacBook Pro 14 (`public/images/devices/macbook-pro-14.png`, from Alexander Greene's Figma Community mockup) showing `screenshot` (or a child, as a fallback) behind its display. For web and portal views.
- **`<PhoneShot src alt width height priority>`**: a framed phone screenshot (`public/images/ios-*.png`), centered at phone size. The app visual in a product-page hero or spotlight.
- **`<WindowFrame label screenshot aspect focus>`**: a browser window (three window controls on a dark bar). With `screenshot` it shows an approved portal screenshot under the bar; `aspect` (CSS aspect-ratio, default `"1512 / 982"`, the whole shot) crops it and `focus` (CSS object-position, default `"left top"`) keeps the part that matters in view. The spotlight's frame; `MacbookFrame` is the hero's. A child (e.g. `<PortalPreview>`) is the fallback.
- **`<PortalPreview view="overview|branding|groups|surveys|intake">`**: a drawn illustration of the provider portal. Only a fallback, for when no approved screenshot shows that area of the product at all (see rule 8).
- **`<Actions>`**: the button row under a text block (2.5rem above it).
- **`<FluidSection data first background>`** (`@/components/fluid/FluidSection`): renders a Fluid Engine section built with `lib/fluid.ts`. Its block content is text, image, button, accordion, marquee or the support form.

## Navigation text is lowercase

Every menu label, dropdown item and the mobile menu's "back" button is lowercase, like shocktalk.io's Squarespace menu. Write labels in `lib/site.ts` in lowercase; the header also renders nav text lowercase as a backstop. `npm run check:design` fails on a capitalized label in `nav` or capitalized visible text in `components/Header.tsx`. (The footer's legal links are not part of the menu.)

## Page composition: hierarchy first

New pages had all the right pieces and still felt crowded, cramped and flat at once, because everything had the same weight. What fixed it was hierarchy. `app/clinics/page.tsx` is the reference product page; copy its shape.

1. **One message and one focal point per section.** If two things compete for attention in a section, cut or demote one.
2. **Hero:** a centered narrow block with an eyebrow (`<p className="text-accent">`, lowercase, 1–3 words), an `h2` of at most ~7 words, one `text-large` line, and one button (`<Actions>`). Then the visual on its own row, large, in a `medium` layout: a device frame (`MacbookFrame` for web and portal, `PhoneShot` for the app). The visual carries the hero, not paragraphs.
3. **Features:** at most four `Feature`s in a 2 × 2 grid (or three across), each with an icon, a title of about 5 words and one or two short sentences. No screenshots or previews inside the grid.
4. **Spotlight:** at most one per page, for the newest or most important thing: text in `<Block span={5}>` and the visual in `<Block span={7}>`. Text comes first in the markup, so phones read text then visual. The visual is a real screenshot in `<WindowFrame screenshot=…>`, cropped with `aspect` to the part of the page that shows the feature (the window is about 330px wide on phones, so crop tight). The laptop leads in the hero; the window is the lighter frame a level down.
5. **Close** with `<CtaBand>`, never a one-off band.
6. **Same column for content sections:** use `ClassicLayout width="medium"` after the hero so left edges line up.
7. **Spacing:** the hero gets `paddingBottom="sm"`; content sections get `padding="md"`. Don't stack two `lg` paddings, which leaves dead gaps.
8. **Real screenshots over drawings:** use approved screenshots from the capture library: portal shots in `MacbookFrame screenshot=…` (hero) or `WindowFrame screenshot=…` (spotlight), app shots as phone images. They're captured from the synthetic marketing seed (fictional people only) and approved by a person in Slack. Save them under `public/images/screens/<device>/<id>.png`. Never use a screenshot that wasn't approved, and never one of production or real data.
   - **The closest real shot beats a drawing.** If an approved shot shows the feature's area of the product (its page or tab), use it, even when it doesn't show the newest detail: e.g. the portal's Surveys page for anything about surveys. Draw with `PortalPreview` only when no approved shot shows that area at all.
   - **Say what's missing.** List the shots that would show the detail better under "Screenshots worth capturing" in the PR, so they can be captured; don't draw them instead.
9. **Mentioned isn't shown.** A feature that's only named in a feature-grid card or a sentence has never been shown. When a release adds to such a feature, spotlight the whole feature (what it is and does, then what's new) rather than only the new detail, and say in the PR that you widened it.
10. **Avoid:** several small screenshots or previews on one page, long paragraphs (break them up or cut them), numbered labels standing in for icons, and empty-looking device screens (fill a preview so it looks in use).
11. **Look before you ship:** at 1440 and 375, ask what you see first, whether each section has exactly one focal point, whether anything looks crowded or empty, and whether phones read text before visuals.

## Deciding what to feature: relevance and placement

A release's features don't all deserve the same space. Judge each one like a marketer, decide where it goes yourself, and explain the call in the PR. Ask Austin only what the code and the rules can't settle (whether something may be promoted at all), never where it goes.

1. **Where it lives and who operates it.** Each feature in the brief says whether it's in the provider portal, the client app, or both, and who uses it day to day (clients, providers, clinic admins). That decides its page and its visual:
   - **Provider-portal features** go on the providers or clinics pages, with a real portal screenshot (`MacbookFrame` in a hero, `WindowFrame` in a spotlight).
   - **Client-app features** go on the home or clients pages, with a phone screenshot (`PhoneShot`).
   - **Features in both**: show each audience the side they use. For research surveys, for example, clinic admins see setting it up in the portal and clients see answering in the app.
   - A portal feature never gets a phone screen, and an app feature never gets a portal shot.
2. **Who cares, and why.** For each feature, name who on this page would care (clients, providers, clinics and tribal programs), what problem it solves for them in their words, and how much it would sway them toward ShockTalk. Write it in the PR body under "What leads and why".
3. **Lead with what the page's audience would choose ShockTalk for.** The hero and the spotlight go to the most compelling thing for that page's visitors, not simply the newest feature.
4. **Specialist features support; they don't lead.** Admin, compliance, privacy and research features (roles, permissions, data handling, research anonymization) matter a lot to a specific group, such as clinics and tribal programs that run program evaluations, report for grants, or care about who controls their community's data. Give them one clear supporting line or a feature-grid item on that group's page, saying what it lets them do. They aren't a headline, and not on the clients page.
5. **One area, one section.** Several features about the same part of the product (e.g. surveys: building them, paper forms, research use) make one section about that area, with the newest detail as a supporting point.
6. **Leaving out is fine.** Not every shipped feature belongs on the site. Say in the PR what you left out and why.
7. **Exact wording for privacy and data claims.** Say precisely who can see what (approved lines are in the agent repo's `asset-kit/approved-wording.md`). Never call something "anonymous" if anyone can still see who it was.

## Common sections (house style for new pages)

| Section | Build it with |
| --- | --- |
| Product page hero | Centered `<ClassicLayout width="narrow">` block (eyebrow, `h2`, `text-large` line, `<Actions>` button), `<Spacer />`, then `<ClassicLayout width="medium">` with `<Reveal><MacbookFrame priority>…</MacbookFrame></Reveal>` (`app/clinics/page.tsx`) |
| Feature grid with icons | `<ClassicLayout width="medium">`, `<Block flush="top"><Heading level={2}>`, then `<Block span={6}><Feature icon={…} title="…"><p>…</p></Feature></Block>` per item (at most 4) |
| Spotlight (one per page) | `<ClassicLayout width="medium">` with text in `<Block span={5}>` (eyebrow, `h3`, short paragraph) and `<WindowFrame screenshot="/images/screens/laptop/<id>.png" aspect="1512 / 660">` in `<Block span={7}>` (`app/style-guide/page.tsx`) |
| Hero with an app screenshot | `<Section first inset height="medium"><ClassicLayout><Block flush="y"><ImageCard … />` (`app/page.tsx`) |
| Steps or feature columns | `<Section inset height="small"><ClassicLayout>`, then `<Block flush="top"><Heading level={2}>` and one `<Block span={4}>` per item containing `<Prose><h4>title</h4><p>…</p></Prose>` |
| Image + title + text cards | `<ListSection preset="cards">`, or `preset="profiles"` for people |
| FAQ | A heading block plus an `<Accordion>` block. Put them in a classic layout, or in a Fluid section to place them side by side the way Pricing does |
| Closing call to action | `<CtaBand heading="…" action={<Button size="large">…</Button>} />` |
| Free-form arrangement (overlapping, offset, mixed sizes) | Fluid Engine (below) |

Item titles inside a section use `h4`. Section headings use `h2`, or `h3` for a smaller heading. `/style-guide` shows each of these.

## Adding a page

1. Create `app/<route>/page.tsx` with `export const metadata = { title }`, and add it to `nav` or `footerLinks` in `lib/site.ts` if it should be linked.
2. Pick a layout per section:
   - **Use a pattern from "Common sections" above when one fits.**
   - **Free-form grid: Fluid Engine.** Build it with `fluidSection` + `place` from `lib/fluid.ts` (example below; `app/how-it-works/page.tsx` is a full page).
     - Columns are 1–24 on desktop and 1–8 on phones.
     - `align` sets vertical alignment inside the cell; `bleed` spans gutter to gutter.
     - **Sizing rows:** one desktop row plus its gap is ≈40px at 1440px wide; a phone row plus its gap is 35px. Give a block `rows ≈ content height ÷ 40` on desktop (÷ 35 on phones), rounded up. Typical sizes:
       - a one-line heading: 2 rows
       - each line of 16px text: about 1 row
       - an accordion: about 2½ rows per question on desktop, 2 on phones
       - a phone screenshot: 15–19 rows

       Rows grow when content is taller, so undersizing doesn't clip anything, but it squeezes the gap to the next block. Check the result at all five sizes.
3. The first section gets `first`. Put images in `public/images/`.
4. Animations: h1–h3, paragraphs and h4s in `main` animate automatically, and so do Fluid images, Fluid buttons, list images and list buttons. In a classic `Block`, wrap a button or image in `<Reveal>`, as `CtaBand` does. Exception: `ImageCard`'s `action` stays static, matching live.
5. Run `npm run check:design`, `npx tsc --noEmit` and `npm run lint`, then look at the page at all five sizes. For pages that exist on live, also run the parity checks below.
   - If `tsc` reports errors in `.next/types/validator.ts` about routes that no longer exist, they come from an old `next build`. Delete `.next/types`; the build regenerates it.

```tsx
import type { Metadata } from "next";
import { FluidSection } from "@/components/fluid/FluidSection";
import { button, fluidSection, image, place, text } from "@/lib/fluid";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "example" };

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

How it's built:
- The hidden starting state is CSS (`globals.css` §5). Its selectors must stay in sync with `SLIDE_SELECTOR` and `FADE_SELECTOR` in `SiteAnimations.tsx`.
- Reveals play through the Web Animations API (`fill: "forwards"`) and never write DOM attributes. Next hydrates page content after the layout, so writing attributes onto server-rendered markup causes hydration mismatches. Don't change this to class or attribute toggling.
- Content that appears after load (like accordion answers) must be excluded from the selectors, or it stays hidden until its section scrolls back into view.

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
- `next dev` occasionally misses an edit, most often to `app/globals.css` but sometimes to `.tsx` files written by scripts. If the page doesn't reflect your change, change the file again (even adding a newline) and wait a few seconds before re-checking.
- Changes to `next.config.ts` restart the server.
