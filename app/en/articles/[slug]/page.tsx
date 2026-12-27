import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetail from "@/app/components/articles/ArticleDetail";
import SiteLayout from "@/app/components/layout/SiteLayout";
import { getPublishedArticle } from "@/lib/articles";
import { removeStoreSuffix } from "@/lib/seo-metadata";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug, "en");
  if (!article) return { title: "Article not found" };

  const title = removeStoreSuffix(article.metaTitle, "Wasama Perfume");
  const description = article.metaDescription ?? article.excerpt ?? undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/en/articles/${encodeURIComponent(article.slug)}`,
      languages: {
        "ar-EG": `/articles/${encodeURIComponent(article.slug)}`,
        en: `/en/articles/${encodeURIComponent(article.slug)}`,
      },
    },
    openGraph: {
      type: "article",
      siteName: "Wasama Perfume",
      locale: "en_US",
      title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
      publishedTime: article.publishedAt?.toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function EnglishArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug, "en");
  if (!article) notFound();

  return (
    <SiteLayout locale="en">
      <ArticleDetail article={article} locale="en" />
    </SiteLayout>
  );
}
