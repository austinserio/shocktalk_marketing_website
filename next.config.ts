import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents / partialPrefetching aren't fully supported on
  // @opennextjs/cloudflare yet and hang the Worker at request time.
  // Previews and the bare workers.dev URL must never be indexed; shocktalk.io is untouched.
  headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.workers\\.dev)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  redirects() {
    return [
      { source: "/group-events", destination: "/how-it-works", permanent: true },
      { source: "/about", destination: "/team", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
