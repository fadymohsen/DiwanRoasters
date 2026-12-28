import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { BLOG_POSTS } from "@/data/blogs";
import { getPublicCatalog } from "@/lib/server/catalog";
import { SITE } from "@/lib/site";

const PRIORITY: Record<string, number> = {
  "":                    1.0,
  "/shop":               0.9,
  "/custom-blend":       0.9,
  "/blog":               0.8,
  "/our-story":          0.7,
  "/links":              0.5,
  "/contact":            0.7,
  "/gift-box":           0.6,
  "/privacy":            0.3,
  "/refund-policy":      0.3,
  "/cancellation-policy":0.3,
  "/shipping-policy":    0.3,
};

const FREQ: Record<string, MetadataRoute.Sitemap[number]["changeFrequency"]> = {
  "":                    "weekly",
  "/shop":               "weekly",
  "/custom-blend":       "weekly",
  "/blog":               "weekly",
  "/our-story":          "monthly",
  "/contact":            "monthly",
  "/links":              "monthly",
  "/gift-box":           "monthly",
  "/privacy":            "yearly",
  "/refund-policy":      "yearly",
  "/cancellation-policy":"yearly",
  "/shipping-policy":    "monthly",
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ids = await getPublicCatalog().then((c) => c.items.map((i) => i.id)).catch(() => PRODUCTS.map((p) => p.id));
  const staticPaths = ["", "/shop", "/custom-blend", "/blog", "/our-story", "/contact", "/links", "/gift-box", "/privacy", "/refund-policy", "/cancellation-policy", "/shipping-policy"];
  const blogPaths = BLOG_POSTS.map((p) => `/blog/${p.slug}`);
  const paths = [...staticPaths, ...ids.map((id) => `/shop/${id}`), ...blogPaths];
  return paths.flatMap((p) =>
    (["en", "ar"] as const).map((l) => ({
      url: `${SITE.baseUrl}/${l}${p}`,
      changeFrequency: FREQ[p] ?? (p.startsWith("/blog/") ? "monthly" : "weekly"),
      priority: PRIORITY[p] ?? (p.startsWith("/blog/") ? 0.7 : 0.8),
      alternates: { languages: { en: `${SITE.baseUrl}/en${p}`, ar: `${SITE.baseUrl}/ar${p}` } },
    })),
  );
}
