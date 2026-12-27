import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { sanitizeArticleHtml } from "@/lib/article-html";
import ArticleForm from "../../ArticleForm";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <ArticleForm
      article={{
        ...article,
        contentAr: sanitizeArticleHtml(article.contentAr),
        contentEn: article.contentEn ? sanitizeArticleHtml(article.contentEn) : null,
      }}
    />
  );
}
