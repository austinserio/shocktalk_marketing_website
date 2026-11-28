import Image from "next/image";

/* Pass these to <Section background={…}>. */

/* The site's looping gradient video (home + pricing heroes), at 85% opacity. */
export function BackgroundVideo({
  src = "/video/hero-bg.mp4",
  poster = "/images/hero-poster.jpg",
}: {
  src?: string;
  poster?: string;
}) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      aria-hidden
      style={{ opacity: 0.85 }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

/* Muted, looping YouTube video scaled to cover the section (Product Vision hero). */
export function YouTubeBackground({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  return (
    <div className="absolute inset-0 [container-type:size]">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1`}
        title={title}
        allow="autoplay; encrypted-media"
        tabIndex={-1}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 border-0"
        style={{
          width: "max(100cqw, 177.78cqh)",
          height: "max(56.25cqw, 100cqh)",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}

/* Cover image with Squarespace's default 15% black overlay. */
export function BackgroundImage({
  src,
  overlay = 0.15,
}: {
  src: string;
  overlay?: number;
}) {
  return (
    <>
      <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
      {overlay > 0 && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: overlay }}
        />
      )}
    </>
  );
}
