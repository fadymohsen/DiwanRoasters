import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogs";
import Article from "./Article";

type Props = { params: Promise<{ slug: string }> };

async function Story({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(item => item.slug === slug);
  if (!post) notFound();
  return <Article post={post} />;
}

export default function BlogPostPage(props: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-sandy" />}><Story {...props} /></Suspense>;
}
