import "server-only";

import type { Article } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { Locale } from "@/lib/translations";
import { sanitizeArticleHtml } from "@/lib/article-html";

function presentArticle(article: Article, locale: Locale) {
  return {
    ...article,
    title: locale === "en" ? article.titleEn || article.titleAr : article.titleAr,
    excerpt:
      locale === "en"
        ? article.excerptEn || article.excerptAr || article.contentEn || article.contentAr
        : article.excerptAr || article.contentAr,
    content: sanitizeArticleHtml(locale === "en" ? article.contentEn || article.contentAr : article.contentAr),
    metaTitle: locale === "en" ? article.metaTitleEn || article.titleEn || article.titleAr : article.metaTitleAr || article.titleAr,
    metaDescription:
      locale === "en"
        ? article.metaDescriptionEn || article.excerptEn || article.excerptAr
        : article.metaDescriptionAr || article.excerptAr,
  };
}

export async function getPublishedArticles(locale: Locale) {
  const articles = await prisma.article.findMany({
    where: { isPublished: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return articles.map((article) => presentArticle(article, locale));
}

export async function getPublishedArticle(slug: string, locale: Locale) {
  const article = await prisma.article.findFirst({
    where: { slug, isPublished: true },
  });

  return article ? presentArticle(article, locale) : null;
}

export function isArticleCoverImage(value: string | null | undefined) {
  if (!value) return false;
  if (value.startsWith("/")) return true;

  try {
    const url = new URL(value);
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME || "cin4fdsx";
    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.startsWith(`/${cloudName}/image/upload/`)
    );
  } catch {
    return false;
  }
}
