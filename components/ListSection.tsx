import Image from "next/image";
import {
  Button,
  RichText,
  Section,
  type SectionPadding,
} from "@/components/ui";

export type ListItem = {
  title: string;
  /** Rich-text HTML (first-party) */
  html: string;
  image: { src: string; alt: string; width: number; height: number };
  button?: { text: string; href: string };
};

type Layout = {
  padding: SectionPadding;
  /** gap between columns, px (also the row gap when stacked) */
  gap: number;
  /** image box ratio, height / width */
  ratio: number;
  /** spacing as % of the column width (Squarespace list "spacing" settings) */
  mediaGap: number;
  descGap: number;
  buttonGap: number;
};

/*
  The two list layouts used on shocktalk.io:
  - profiles: portrait 3:4 photos, tight spacing, no buttons (Team)
  - cards: landscape 4:3 images, title/text/button cards (Product Vision)
*/
export const LIST_PRESETS: Record<"profiles" | "cards", Layout> = {
  profiles: {
    padding: "md",
    gap: 100,
    ratio: 4 / 3,
    mediaGap: 4,
    descGap: 1,
    buttonGap: 0,
  },
  cards: {
    padding: "lg",
    gap: 60,
    ratio: 0.75,
    mediaGap: 6,
    descGap: 6,
    buttonGap: 6,
  },
};

type Props = Partial<Layout> & {
  items: ListItem[];
  preset: keyof typeof LIST_PRESETS;
  /** Centered section title above the list (e.g. "Our Team") */
  title?: string;
  first?: boolean;
};

/*
  Squarespace "simple list" (user-items-list) section: 3 columns from 768px,
  stacked below, 3vw side padding at every width.
*/
export function ListSection({
  items,
  preset,
  title,
  first,
  ...overrides
}: Props) {
  const { padding, gap, ratio, mediaGap, descGap, buttonGap } = {
    ...LIST_PRESETS[preset],
    ...overrides,
  };
  return (
    <Section first={first} padding={padding}>
      {title && (
        <div className="px-edge pb-[40px] text-center">
          <p className="m-0 font-display text-list-heading">{title}</p>
        </div>
      )}
      <ul
        className="m-0 grid list-none grid-cols-1 px-edge md:grid-cols-3 md:items-start"
        style={{ gap }}
      >
        {items.map((item) => (
          <li key={item.title} className="flex flex-col">
            <div style={{ marginBottom: `${mediaGap}%` }}>
              {/* Squarespace adds 1px to the ratio box */}
              <div
                data-reveal="slide"
                className="relative w-full overflow-hidden"
                style={{ paddingBottom: `calc(${ratio * 100}% + 1px)` }}
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 94vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="m-0 text-left font-display text-list-title">
                {item.title}
              </h2>
              <div style={{ marginTop: `${descGap}%` }}>
                <RichText html={item.html} className="text-small" />
              </div>
              {item.button && (
                <div style={{ marginTop: `${buttonGap}%` }}>
                  <div data-reveal="slide">
                    <Button href={item.button.href} size="small">
                      {item.button.text}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
