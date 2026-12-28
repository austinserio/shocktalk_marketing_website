import type { Metadata } from "next";
import { faClipboardList, faPeopleGroup } from "@fortawesome/free-solid-svg-icons";
import { FluidSection } from "@/components/fluid/FluidSection";
import { ListSection, type ListItem } from "@/components/ListSection";
import {
  Accordion,
  Block,
  Button,
  ClassicLayout,
  Actions,
  CtaBand,
  Feature,
  GalleryReel,
  MacbookFrame,
  PhoneShot,
  PortalPreview,
  WindowFrame,
  Heading,
  ImageCard,
  Prose,
  RichText,
  Section,
  Spacer,
} from "@/components/ui";
import {
  accordion,
  button,
  fluidSection,
  image,
  marquee,
  place,
  text,
} from "@/lib/fluid";
import { site } from "@/lib/site";

/*
  Living style guide: every token and component in the design system, built
  only from what AGENTS.md documents. It doubles as the check that the system
  is complete — `npm run check:design` must pass on this page too.
  Not linked from the site and excluded from search engines.
*/
export const metadata: Metadata = {
  title: "style guide",
  robots: { index: false, follow: false },
};

const PHONE = {
  src: "/images/ios-home.png",
  alt: "ShockTalk iOS home screen",
  width: 1203,
  height: 2484,
};

const fluid = fluidSection({
  height: "medium",
  blocks: [
    place(
      text(
        "<h2>Fluid Engine section</h2><p>Built with <code>fluidSection</code> + <code>place</code>: 24 columns on desktop, 8 on phones.</p>",
      ),
      {
        desktop: { row: 1, col: 1, cols: 12, rows: 4 },
        mobile: { row: 1, col: 1, cols: 8, rows: 5 },
      },
    ),
    place(image(PHONE.src, PHONE.alt), {
      desktop: { row: 1, col: 15, cols: 10, rows: 16, align: "center" },
      mobile: { row: 13, col: 2, cols: 6, rows: 14, align: "center" },
    }),
    place(button("download", site.appStoreUrl), {
      desktop: { row: 6, col: 1, cols: 4, rows: 2, align: "center" },
      mobile: { row: 7, col: 1, cols: 5, rows: 2 },
    }),
    place(
      accordion([
        {
          q: "Accordion question",
          a: "<p>Answers are rich text in the small paragraph style.</p>",
        },
        { q: "Another question", a: "<p>Only one item is open at a time.</p>" },
      ]),
      {
        desktop: { row: 9, col: 1, cols: 12, rows: 5 },
        mobile: { row: 10, col: 1, cols: 8, rows: 3 },
      },
    ),
  ],
});

const strip = fluidSection({
  height: "custom",
  padY: 0.1,
  minHeight: "1vh",
  blocks: [
    place(marquee(["Scrolling marquee text", "moves right at 60px/s"]), {
      desktop: { row: 1, bleed: true, rows: 2, align: "center" },
      mobile: { row: 1, bleed: true, rows: 2, align: "center" },
    }),
  ],
});

const cards: ListItem[] = [
  {
    title: "List card",
    html: '<p>ListSection preset="cards": 4:3 image, title, text, button.</p>',
    image: {
      src: "/images/logo.png",
      alt: "ShockTalk logo",
      width: 2500,
      height: 1879,
    },
    button: { text: "Learn", href: "/style-guide" },
  },
  {
    title: "Second card",
    html: "<p>Three columns from 768px, stacked on phones.</p>",
    image: {
      src: "/images/iphone35a.png",
      alt: "App screen",
      width: 1125,
      height: 2277,
    },
    button: { text: "Watch", href: "/style-guide" },
  },
  {
    title: "Third card",
    html: '<p>Use preset="profiles" for portrait team photos.</p>',
    image: {
      src: "/images/iphone35b.png",
      alt: "App screen",
      width: 1125,
      height: 2277,
    },
    button: { text: "Play", href: "/style-guide" },
  },
];

const REEL = ["iphone35c", "iphone55", "iphone56"].map((name) => ({
  src: `/images/${name}.png`,
  alt: name,
  width: 1125,
  height: 2277,
}));

export default function StyleGuidePage() {
  return (
    <>
      <Section first inset height="medium">
        <ClassicLayout>
          <Block span={12} flush="top">
            <Prose>
              <h2>Style guide</h2>
              <p className="text-large">
                Every token and component of the ShockTalk design system,
                measured from shocktalk.io. See AGENTS.md.
              </p>
            </Prose>
          </Block>

          <Block span={6}>
            <Prose>
              <h3>Type</h3>
              <h2>Heading 2 — text-h2</h2>
              <h3>Heading 3 — text-h3</h3>
              <h4>Heading 4 — text-h4</h4>
              <p className="font-display text-logo">ShockTalk — text-logo</p>
              <p className="font-display text-list-title">
                List title — text-list-title
              </p>
              <p className="text-large">Large paragraph — text-large</p>
              <p className="text-body">Body paragraph — text-body (default)</p>
              <p className="text-small">Small paragraph — text-small</p>
              <p>
                <a className="link-muted" href={`mailto:${site.email}`}>
                  Muted link — .link-muted
                </a>
              </p>
            </Prose>
          </Block>

          <Block span={6}>
            <Prose>
              <h3>Colour</h3>
              <p className="text-accent">text-accent — brand orange</p>
              <p className="text-muted">text-muted — link grey</p>
              <p className="bg-accent text-black">bg-accent</p>
              <h3>Buttons</h3>
            </Prose>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/style-guide" size="small">
                small
              </Button>
              <Button href="/style-guide">medium</Button>
              <Button href="/style-guide" size="large">
                large
              </Button>
              <Button href={site.appStoreUrl} size="header">
                header
              </Button>
            </div>
          </Block>

          <Block span={6}>
            <Heading level={3}>Accordion in a classic block</Heading>
            <Accordion
              items={[
                {
                  q: "Accordion question",
                  a: "<p>Works in a Block or a Fluid section.</p>",
                },
                {
                  q: "Another question",
                  a: "<p>Only one item is open at a time.</p>",
                },
              ]}
            />
          </Block>

          <Block span={12}>
            <Heading level={3}>Rich text</Heading>
            <RichText
              html={`<h4>RichText renders first-party HTML</h4><p class="sqsrte-large">sqsrte-large paragraph</p><p>Normal paragraph with a <a href="/support">muted link</a>.</p><p data-indent="1">data-indent="1"</p><p data-indent="2">data-indent="2"</p><p class="sqsrte-small">sqsrte-small paragraph</p>`}
            />
          </Block>
        </ClassicLayout>
      </Section>

      <Section inset height="small">
        <ClassicLayout width="medium">
          <Block span={12} flush="top">
            <Heading level={3}>Classic layout — medium (75%)</Heading>
          </Block>
          <Block span={5}>
            <Heading level={2}>Block span 5</Heading>
          </Block>
          <Spacer span={1} />
          <Block span={6}>
            <p>
              Block span 6 next to a span-1 spacer. Columns stack below 768px
              and spacers disappear.
            </p>
          </Block>
        </ClassicLayout>
      </Section>

      <Section inset height="medium">
        <ClassicLayout>
          <Block flush="y">
            <ImageCard
              image={PHONE}
              title="ImageCard"
              action={<Button href="/style-guide">call to action</Button>}
            >
              <p className="text-large">
                The home-page card: image on one side, caption on the other.
              </p>
              <p>imageSide=&quot;left&quot; flips it.</p>
            </ImageCard>
          </Block>
        </ClassicLayout>
      </Section>

      <FluidSection data={fluid} />
      <FluidSection data={strip} />

      <ListSection preset="cards" items={cards} />

      <Section>
        <GalleryReel images={REEL} />
      </Section>

      <Section inset height="small">
        <ClassicLayout>
          <Block span={5} flush="top">
            <Prose>
              <h3>Device frames</h3>
              <p>
                <code>MacbookFrame</code> puts its children behind the display of a
                MacBook Pro 14 (frame from &ldquo;Realistic MacBook Pro 14 mockup&rdquo;
                by Alexander Greene, Figma Community). <code>WindowFrame</code> is a
                browser window for a single feature. <code>PortalPreview</code> is an
                illustration of the provider portal (placeholder data only) for either.
              </p>
            </Prose>
            <Actions>
              <Button href={site.providerPortalUrl}>Actions: spaced button row</Button>
            </Actions>
          </Block>
          <Block span={7} flush="top">
            <MacbookFrame label="Style guide: MacBook frame with the portal overview">
              <PortalPreview view="overview" />
            </MacbookFrame>
          </Block>
          <Block span={6}>
            <Feature icon={faPeopleGroup} title="Feature: icon, title, text">
              <p>Gold IconDisc from the provider portal, then an h4 and one or two short sentences.</p>
            </Feature>
          </Block>
          <Block span={6}>
            <Feature icon={faClipboardList} title="Four at most per grid">
              <p>2 × 2 with span 6, or three across with span 4.</p>
            </Feature>
          </Block>
          <Block span={6}>
            <WindowFrame label="Style guide: window frame with the survey view">
              <PortalPreview view="surveys" />
            </WindowFrame>
          </Block>
          <Block span={6}>
            <WindowFrame label="Style guide: window frame with the groups view">
              <PortalPreview view="groups" />
            </WindowFrame>
          </Block>
          <Block span={6}>
            <Prose>
              <h4>PhoneShot</h4>
              <p>
                A phone screenshot at phone size. The <code>ios-*.png</code>{" "}
                mockups include their frame; approved app screenshots from the
                capture library don&rsquo;t, so pass <code>bare</code> for rounded
                screen corners and a soft shadow.
              </p>
            </Prose>
          </Block>
          <Block span={6}>
            <PhoneShot
              bare
              src="/images/screens/android/home.png"
              alt="Style guide: bare PhoneShot with the Android home screen"
              width={1080}
              height={2408}
            />
          </Block>
        </ClassicLayout>
      </Section>

      <CtaBand
        heading="CtaBand — closing call to action"
        action={
          <Button href={site.appStoreUrl} size="large">
            download
          </Button>
        }
      />
    </>
  );
}
