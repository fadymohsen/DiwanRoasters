import { Suspense } from "react";
import { notFound } from "next/navigation";
import { readBlogs } from "@/lib/server/catalog";
import { BLOG_POSTS } from "@/data/blogs";
import type { StoreBlog } from "@/lib/types";
import Article from "./Article";

type Props = { params: Promise<{ slug: string }> };

async function Story({ params }: Props) {
  const { slug } = await params;

  let post: StoreBlog | undefined;
  try {
    const blogs = await readBlogs(true);
    post = blogs.find((b) => b.id === slug);
  } catch {
    const fb = BLOG_POSTS.find((p) => p.slug === slug);
    if (fb) {
      post = { id: fb.slug, title: fb.title, subtitle: fb.subtitle, category: fb.category, date: fb.date, readTime: fb.readTime, cover: fb.cover, coverAlt: fb.coverAlt, body: fb.body, status: "published", sort: 0 };
    }
  }

  if (!post) notFound();
  return <Article post={post} />;
}

export default function BlogPostPage(props: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-sandy" />}><Story {...props} /></Suspense>;
}
