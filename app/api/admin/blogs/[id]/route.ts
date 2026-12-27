import type { NextRequest } from "next/server";
import { body, fail, guardAdmin, json, refreshStore } from "@/lib/server/api";
import { query } from "@/lib/server/db";
import type { StoreBlog } from "@/lib/types";

const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const n = (v: unknown, def = 0) =>
  v === null || v === undefined || v === "" || Number.isNaN(Number(v)) ? def : Math.round(Number(v));

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await guardAdmin(req);
  if (denied) return denied;
  const { id } = await params;
  const d = await body<StoreBlog>(req);
  if (!d || !s(d.title?.en, 300)) return fail("English title is required.");
  if (!/^[a-z0-9-]+$/.test(id)) return fail("Slug must be lowercase letters, numbers and dashes.");
  const now = Date.now();
  try {
    await query(
      `INSERT INTO blogs (id, title_ar, title_en, subtitle_ar, subtitle_en, category_ar, category_en, date, read_time, cover, cover_alt_ar, cover_alt_en, body, status, sort, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$16)
       ON CONFLICT (id) DO UPDATE SET title_ar=$2, title_en=$3, subtitle_ar=$4, subtitle_en=$5, category_ar=$6, category_en=$7, date=$8, read_time=$9, cover=$10, cover_alt_ar=$11, cover_alt_en=$12, body=$13, status=$14, sort=$15, updated_at=$16`,
      [
        id,
        s(d.title?.ar, 300), s(d.title?.en, 300),
        s(d.subtitle?.ar, 1000), s(d.subtitle?.en, 1000),
        s(d.category?.ar, 100), s(d.category?.en, 100),
        s(d.date, 20),
        Math.max(1, n(d.readTime, 1)),
        s(d.cover, 500),
        s(d.coverAlt?.ar, 300), s(d.coverAlt?.en, 300),
        JSON.stringify(d.body ?? { en: [], ar: [] }),
        d.status === "published" ? "published" : "draft",
        n(d.sort),
        now,
      ],
    );
    await refreshStore();
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Could not save the blog post.", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await guardAdmin(req);
  if (denied) return denied;
  const { id } = await params;
  await query("DELETE FROM blogs WHERE id = $1", [id]);
  await refreshStore();
  return json({ ok: true });
}
