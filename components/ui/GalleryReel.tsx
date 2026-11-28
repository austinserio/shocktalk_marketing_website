import Image from "next/image";

/*
  Squarespace gallery "reel" (no controls): a strip of images at a fixed
  viewport-height, edge to edge with no gaps, the first image centred and the
  sequence repeating in both directions. Use inside <Section> (no inset).
*/
export function GalleryReel({
  images,
  height = 40,
}: {
  images: { src: string; alt: string; width: number; height: number }[];
  /** strip height in vh (live uses 40) */
  height?: number;
}) {
  const half = 12; // enough copies each side to fill ultra-wide screens
  return (
    <div
      className="flex w-full justify-center overflow-hidden"
      style={{ height: `${height}vh` }}
    >
      {Array.from({ length: half * 2 + 1 }, (_, i) => {
        const img =
          images[
            (((i - half) % images.length) + images.length) % images.length
          ];
        return (
          <Image
            key={i}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={`${height / 2}vh`}
            className="h-full w-auto max-w-none shrink-0"
          />
        );
      })}
    </div>
  );
}
