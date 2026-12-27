import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DIWAN ديوان",
    short_name: "DIWAN",
    description:
      "DIWAN Roastery, Cairo — artisan Turkish coffee, espresso and flavored blends, delivered across Egypt.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F4ECDC",
    theme_color: "#0E3A33",
    categories: ["food", "shopping"],
    icons: [
      {
        src: "/assets/diwan/favicon-32.png",
        sizes: "32x32",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/diwan/apple-touch-icon-180.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/diwan/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/diwan/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
