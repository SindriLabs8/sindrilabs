import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/editorial/article-page";
import { stories } from "@/lib/editorial";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) return { title: "Article not found - Trial Post" };

  return {
    title: `${story.title} - Trial Post`,
    description: story.summary,
  };
}

export default async function ArticleRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();

  return <ArticlePage story={story} />;
}
