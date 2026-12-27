import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/site";
import Journal from "./Journal";

type Props = { params: Promise<{ lang: string }> };

async function Index({ params }: Props) {
  if (!hasLocale((await params).lang)) notFound();
  return <Journal />;
}

export default function BlogPage(props: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-sandy" />}><Index {...props} /></Suspense>;
}
