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
  const article = await getPublishedArticle(slug, "ar");
  if (!article) return { title: "المقال غير موجود" };

  const title = removeStoreSuffix(article.metaTitle, "وسامة برفيوم");
  const description = article.metaDescription ?? article.excerpt ?? undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/articles/${encodeURIComponent(article.slug)}`,
      languages: {
        "ar-EG": `/articles/${encodeURIComponent(article.slug)}`,
        en: `/en/articles/${encodeURIComponent(article.slug)}`,
      },
    },
    openGraph: {
      type: "article",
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

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug, "ar");
  if (!article) notFound();

  return (
    <SiteLayout locale="ar">
      <ArticleDetail article={article} locale="ar" />
    </SiteLayout>
  );
}
