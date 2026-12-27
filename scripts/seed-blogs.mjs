// Seeds the 3 initial blog posts into the blogs table.
// Run:  node --env-file=.env scripts/seed-blogs.mjs
import pg from "pg";
import { SCHEMA_SQL } from "../lib/server/schema.ts";
import { BLOG_POSTS } from "../data/blogs.ts";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set. Run with: node --env-file=.env scripts/seed-blogs.mjs");

const db = new pg.Client({ connectionString: url });
await db.connect();

try {
  // Ensure blogs table exists
  await db.query(SCHEMA_SQL);
  console.log("schema ready");

  const have = (await db.query("SELECT count(*)::int AS n FROM blogs")).rows[0].n;
  if (have > 0) {
    console.log(`blogs table already has ${have} rows — skipping seed`);
    console.log("To re-seed, DELETE FROM blogs first.");
  } else {
    const now = Date.now();
    await db.query("BEGIN");
    for (const [i, post] of BLOG_POSTS.entries()) {
      await db.query(
        `INSERT INTO blogs
           (id, title_ar, title_en, subtitle_ar, subtitle_en, category_ar, category_en,
            date, read_time, cover, cover_alt_ar, cover_alt_en, body, status, sort,
            created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$16)`,
        [
          post.slug,
          post.title.ar, post.title.en,
          post.subtitle.ar, post.subtitle.en,
          post.category.ar, post.category.en,
          post.date,
          post.readTime,
          post.cover,
          post.coverAlt.ar, post.coverAlt.en,
          JSON.stringify(post.body),
          "published",
          i,
          now,
        ],
      );
      console.log(`  ✓ inserted: ${post.slug}`);
    }
    await db.query("COMMIT");
    console.log(`\n${BLOG_POSTS.length} blog posts seeded successfully.`);
  }
} catch (err) {
  await db.query("ROLLBACK").catch(() => {});
  console.error("Seed failed:", err.message);
  process.exit(1);
} finally {
  await db.end();
}
