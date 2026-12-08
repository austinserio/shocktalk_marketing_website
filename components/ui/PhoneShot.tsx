import Image from "next/image";

/*
  A phone screenshot that already includes its device frame (the
  public/images/ios-*.png mockups), centered at a size that reads as a phone
  rather than filling the row. Use it for the app visual in a product-page hero
  or a spotlight, the way MacbookFrame carries web and portal pages.
*/
export function PhoneShot({
  src,
  alt,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <div className="phone-shot">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 360px, 72vw"
        priority={priority}
      />
    </div>
  );
}
