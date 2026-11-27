import Image from "next/image";
import { Button, RichText, Section, type SectionPadding } from "@/components/ui";

export type ListItem = {
  title: string;
  /** Rich-text HTML (first-party) */
  html: string;
  image: { src: string; alt: string; width: number; height: number };
  button?: { text: string; href: string };
};

type Props = {
  items: ListItem[];
  /** Centered section title above the list (e.g. "Our Team") */
  title?: string;
  first?: boolean;
  padding: SectionPadding;
  /** Desktop gap between columns, px (also the row gap when stacked) */
  gap: number;
  /** Image box ratio, height / width (team 4/3, product vision 0.75) */
  ratio: number;
  /** Spacing as % of the column width (Squarespace list "spacing" settings) */
  mediaGap: number;
  descGap: number;
  buttonGap?: number;
};

/*
  Squarespace "simple list" (user-items-list) section: 3 columns from 768px,
  stacked below, 3vw side padding at every width.
*/
export function ListSection({
  items,
  title,
  first,
  padding,
  gap,
  ratio,
  mediaGap,
  descGap,
  buttonGap = 0,
}: Props) {
  return (
    <Section first={first} padding={padding}>
      {title && (
        <div className="px-[3vw] pb-[40px] text-center">
          <p className="m-0 font-display text-list-heading">{title}</p>
        </div>
      )}
      <ul
        className="m-0 grid list-none grid-cols-1 px-[3vw] md:grid-cols-3 md:items-start"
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
              <h2 className="m-0 text-left font-display text-list-title">{item.title}</h2>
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
