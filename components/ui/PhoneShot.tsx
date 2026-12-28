import Image from "next/image";

/*
  A phone screenshot that already includes its device frame (the
  public/images/ios-*.png mockups), centered at a size that reads as a phone
  rather than filling the row. Use it for the app visual in a product-page hero
  or a spotlight, the way MacbookFrame carries web and portal pages.

  `bare` is for raw app screenshots from the capture library
  (public/images/screens/iphone|android/<id>.png), which have no frame: it
  rounds the screen's corners and adds a soft shadow instead.
*/
export function PhoneShot({
  src,
  alt,
  width,
  height,
  priority = false,
  bare = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  bare?: boolean;
}) {
  return (
    <div className={bare ? "phone-shot phone-shot-bare" : "phone-shot"}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={bare ? "(min-width: 768px) 300px, 64vw" : "(min-width: 768px) 360px, 72vw"}
        priority={priority}
      />
    </div>
  );
}
