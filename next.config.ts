import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      // Legacy frame sprites (prebuilt, never change)
      { source: "/frames/:path*", headers: immutable },
      // Brand assets — logos, photos, product images, OG card (content-addressed by filename)
      { source: "/assets/diwan/:path*", headers: immutable },
      // Hero video clips and poster (rebuilt only when footage changes)
      { source: "/video/:path*", headers: immutable },
      // Brewing guide clips
      { source: "/brewing/:path*", headers: immutable },
    ];
  },
  partialPrefetching: true,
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
