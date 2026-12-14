import type { NextRequest } from "next/server";
import { body, fail, guardAdmin, json, refreshStore } from "@/lib/server/api";
import { query } from "@/lib/server/db";
import {
  normalizeCustomBlendConfig,
  type BlendBean,
  type BlendFamily,
  type BlendPreset,
  type BlendRoast,
  type BlendSpice,
  type CustomBlendConfig,
} from "@/lib/customBlend";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num2 = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0;
};
const slug = (v: string, fallback: string) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || fallback;

export async function PUT(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;
  const raw = await body<CustomBlendConfig>(req);
  if (!raw || typeof raw !== "object") return fail("Invalid request");

  const beans: BlendBean[] = (Array.isArray(raw.beans) ? raw.beans : []).slice(0, 60).map((b, idx) => {
    const family: BlendFamily = b?.family === "robusta" ? "robusta" : "arabica";
    const prices: Partial<Record<BlendRoast, number>> = {};
    for (const r of ["light", "medium", "dark"] as const) {
      const p = num2(b?.prices?.[r]);
      if (p > 0 && p <= 500) prices[r] = p;
    }
    const en = str(b?.name?.en, 80);
    const ar = str(b?.name?.ar, 80);
    return {
      id: slug(str(b?.id, 48) || en, `bean-${idx + 1}`),
      family,
      name: { en: en || ar || `Bean ${idx + 1}`, ar: ar || en || `محصول ${idx + 1}` },
      prices,
      notes: { en: str(b?.notes?.en, 200), ar: str(b?.notes?.ar, 200) },
      role: { en: str(b?.role?.en, 160), ar: str(b?.role?.ar, 160) },
      swatch: /^#[0-9a-fA-F]{6}$/.test(str(b?.swatch, 10)) ? str(b?.swatch, 10) : "#8C5835",
      active: b?.active !== false,
    };
  });

  for (const b of beans) {
    if (b.active && Object.keys(b.prices).length === 0) {
      return fail(`Enable at least one roast price for "${b.name.en}".`);
    }
  }

  const spices: BlendSpice[] = (Array.isArray(raw.spices) ? raw.spices : []).slice(0, 40).map((sp, idx) => {
    const en = str(sp?.name?.en, 80);
    const ar = str(sp?.name?.ar, 80);
    return {
      id: slug(str(sp?.id, 48) || en, `spice-${idx + 1}`),
      name: { en: en || ar || `Spice ${idx + 1}`, ar: ar || en || `إضافة ${idx + 1}` },
      gramsPerKg: Math.max(0.5, Math.min(500, num2(sp?.gramsPerKg) || 10)),
      pricePerGram: Math.max(0, Math.min(500, num2(sp?.pricePerGram))),
      hint: { en: str(sp?.hint?.en, 180), ar: str(sp?.hint?.ar, 180) },
      active: sp?.active !== false,
    };
  });

  const presets: BlendPreset[] = (Array.isArray(raw.presets) ? raw.presets : []).slice(0, 20).map((pr, idx) => ({
    id: slug(str(pr?.id, 48) || str(pr?.label?.en, 48), `preset-${idx + 1}`),
    label: { en: str(pr?.label?.en, 80) || `Preset ${idx + 1}`, ar: str(pr?.label?.ar, 80) || `توليفة ${idx + 1}` },
    sub: { en: str(pr?.sub?.en, 140), ar: str(pr?.sub?.ar, 140) },
    type: pr?.type === "espresso" ? "espresso" : "turkish",
    ...(pr?.type === "espresso" ? { grind: pr?.grind === "ground" ? "ground" : "beans" } : {}),
    beans: (Array.isArray(pr?.beans) ? pr.beans : [])
      .map((x) => ({
        id: str(x?.id, 48),
        pct: Math.max(1, Math.min(100, Math.round(Number(x?.pct) || 0))),
        r: (x?.r === "light" || x?.r === "dark" ? x.r : "medium") as BlendRoast,
      }))
      .filter((x) => beans.some((b) => b.id === x.id)),
    spices: (Array.isArray(pr?.spices) ? pr.spices : []).map((s) => str(s, 48)).filter((id) => spices.some((sp) => sp.id === id)),
    active: pr?.active !== false,
  }));

  const saved = normalizeCustomBlendConfig({
    enabled: raw.enabled !== false,
    enableTurkish: raw.enableTurkish !== false,
    enableEspresso: raw.enableEspresso !== false,
    minWeight: raw.minWeight,
    maxWeight: raw.maxWeight,
    defaultWeight: raw.defaultWeight,
    quickWeights: raw.quickWeights,
    beans,
    spices,
    presets,
  });

  if (!saved.enableTurkish && !saved.enableEspresso && saved.enabled) {
    return fail("Keep at least Turkish Coffee or Espresso enabled.");
  }

  try {
    await query("INSERT INTO settings (key, value) VALUES ('custom_blend', $1) ON CONFLICT (key) DO UPDATE SET value = $1", [
      JSON.stringify(saved),
    ]);
    refreshStore();
    return json({ customBlend: saved });
  } catch (e) {
    console.error("save custom_blend failed", e);
    return fail("Could not save custom blend settings.", 500);
  }
}
