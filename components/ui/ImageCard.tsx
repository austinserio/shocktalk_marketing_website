import Image from "next/image";
import type { ReactNode } from "react";

/*
  Squarespace "card" image block (the home hero).
  Desktop: image box 41% wide on one side (image itself 50% of that, centred),
  caption 41% wide with a 9% side inset, vertically centred.
  Phone: stacked; the caption is inset 9% from the top and left.
  Title → body gap is 6% and body → action gap 8% of the caption width.
  Body children are rich-text paragraphs: use <p> / <p className="text-large">.
*/
export function ImageCard({
  image,
  title,
  children,
  action,
  imageSide = "right",
  priority,
}: {
  image: { src: string; alt: string; width: number; height: number };
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  imageSide?: "left" | "right";
  priority?: boolean;
}) {
  return (
    <figure
      className={`m-0 flex flex-col md:justify-between ${
        imageSide === "right" ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <div className="w-full md:w-[41%]" data-reveal="slide">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          sizes="(min-width: 768px) 20vw, 50vw"
          className="mx-auto block h-auto w-1/2"
        />
      </div>
      <figcaption className="ml-[9%] mt-[9%] flex w-[91%] items-center md:mx-[9%] md:mt-0 md:w-[41%]">
        <div className="w-full">
          <h3 className="m-0 font-display text-h3">{title}</h3>
          {children && <div className="rte mt-[6%]">{children}</div>}
          {action && <div className="mt-[8%]">{action}</div>}
        </div>
      </figcaption>
    </figure>
  );
}
