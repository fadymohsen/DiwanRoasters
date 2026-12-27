"use client";

import Brewing from "./Brewing";
import { Categories } from "./Categories";
import CustomBlendTeaser from "./CustomBlendTeaser";
import BlogTeaser from "./BlogTeaser";
import { Business } from "./Business";

/** The DIWAN brand material, shown below the scroll scene. */
export default function DiwanSections() {
  return (
    <div className="diwan">
      <Categories />
      <CustomBlendTeaser />
      <div className="arch-band" aria-hidden="true" />
      <Brewing />
      <BlogTeaser />
      <Business />
    </div>
  );
}
