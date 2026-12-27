"use client";

import { usePathname } from "next/navigation";
import { ScrollProgress } from "@/components/ui/motion";

/** Reading progress bar across the top of every storefront page. */
export default function ProgressGate() {
  // Article pages track the story itself, excluding related links and the footer.
  if (/^\/(ar|en)\/blog\/[^/]+/.test(usePathname())) return null;
  return <ScrollProgress />;
}
