import type { NextRequest } from "next/server";
import { body, fail, guardAdmin, json, refreshStore } from "@/lib/server/api";
import { query } from "@/lib/server/db";
import { normalizeSiteContent, type SiteContent } from "@/lib/siteContent";

export async function PUT(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;
  const raw = await body<Partial<SiteContent>>(req);
  if (!raw || typeof raw !== "object") return fail("Invalid request");

  const saved = normalizeSiteContent(raw);
  try {
    await query(
      "INSERT INTO settings (key, value) VALUES ('site_content', $1) ON CONFLICT (key) DO UPDATE SET value = $1",
      [JSON.stringify(saved)],
    );
    refreshStore();
    return json({ siteContent: saved });
  } catch (e) {
    console.error("save site_content failed", e);
    return fail("Could not save site content.", 500);
  }
}
