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
        // Largest available; browsers downscale as needed.
        // Add 192×192 and 512×512 PNGs for full Chrome PWA badge eligibility.
        src: "/assets/diwan/Diwan_Logo_Colour_1024w.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
