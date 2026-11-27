import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Button, RichText, Section } from "@/components/ui";
import type { FluidBlock, FluidSectionData } from "@/lib/fluid";
import { Accordion } from "./Accordion";
import { Marquee } from "./Marquee";
import { SupportForm } from "./SupportForm";

export type { FluidBlock, FluidSectionData } from "@/lib/fluid";

function BlockContent({ block }: { block: FluidBlock }) {
  switch (block.kind) {
    case "text":
      return <RichText html={block.html} />;
    case "image":
      return (
        <div className="fe-image" data-reveal="slide">
          <Image
            src={block.src}
            alt={block.alt}
            fill
            sizes="(min-width: 768px) 50vw, 90vw"
            style={{
              objectFit: block.fit,
              objectPosition: block.pos === "center" ? "center" : `${block.pos} center`,
            }}
          />
        </div>
      );
    case "button":
      return (
        <div className="fe-button" data-reveal="slide">
          <Button href={block.href} size={block.size} fill>
            {block.text}
          </Button>
        </div>
      );
    case "accordion":
      return <Accordion items={block.items} />;
    case "marquee":
      return <Marquee items={block.items} />;
    case "form":
      return <SupportForm />;
  }
}

/*
  Squarespace Fluid Engine section: 8 columns on phones (24px rows), 24 columns
  from 768px (rows scale with the container width). See lib/fluid.ts.
*/
export function FluidSection({
  data,
  first,
  background,
}: {
  data: FluidSectionData;
  first?: boolean;
  background?: ReactNode;
}) {
  const custom = data.height === "custom";
  const grid = {
    "--fe-m-rows": `repeat(${data.mRows}, minmax(24px, auto))`,
    "--fe-d-rows": `repeat(${data.dRows}, minmax(calc(var(--container-width) * 0.0215), auto))`,
  } as CSSProperties;

  return (
    <Section
      first={first}
      height={data.height === "custom" ? "auto" : data.height}
      padding={custom ? "none" : undefined}
      background={background}
      style={custom && data.minHeight ? { minHeight: data.minHeight } : undefined}
      wrapStyle={
        custom && data.padY ? { paddingBlock: `calc(${data.padY} * var(--su))` } : undefined
      }
    >
      <div className="fe" style={grid}>
        {data.blocks.map((block, i) => (
          <div
            key={i}
            className="fe-block"
            style={
              {
                "--m-area": block.m,
                "--d-area": block.d,
                "--m-z": block.mz,
                "--d-z": block.dz,
                "--m-jc": block.mjc,
                "--d-jc": block.djc,
              } as CSSProperties
            }
          >
            <BlockContent block={block} />
          </div>
        ))}
      </div>
    </Section>
  );
}
