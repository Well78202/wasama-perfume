"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { assertAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { articleHtmlText, sanitizeArticleHtml } from "@/lib/article-html";

export type ArticleFormState = { error: string };

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const articleSchema = z.object({
  slug: z.string().trim().toLowerCase().regex(slugPattern, "اكتب رابطًا إنجليزيًا بحروف صغيرة وافصل الكلمات بشرطة."),
  titleAr: z.string().trim().min(3).max(200),
  titleEn: z.string().trim().max(200),
  excerptAr: z.string().trim().max(500),
  excerptEn: z.string().trim().max(500),
  contentAr: z.string().max(100000),
  contentEn: z.string().max(100000),
  coverImage: z.string().trim().max(1000),
  metaTitleAr: z.string().trim().max(255),
  metaTitleEn: z.string().trim().max(255),
  metaDescriptionAr: z.string().trim().max(500),
  metaDescriptionEn: z.string().trim().max(500),
  isPublished: z.boolean(),
});

function parseArticle(formData: FormData) {
  const value = (name: string) => String(formData.get(name) ?? "");
  const parsed = articleSchema.safeParse({
    slug: value("slug"),
    titleAr: value("titleAr"),
    titleEn: value("titleEn"),
    excerptAr: value("excerptAr"),
    excerptEn: value("excerptEn"),
    contentAr: value("contentAr"),
    contentEn: value("contentEn"),
    coverImage: value("coverImage"),
    metaTitleAr: value("metaTitleAr"),
    metaTitleEn: value("metaTitleEn"),
    metaDescriptionAr: value("metaDescriptionAr"),
    metaDescriptionEn: value("metaDescriptionEn"),
    isPublished: formData.get("isPublished") === "on",
  });

  if (!parsed.success) {
    return { error: "راجع الحقول المطلوبة: العنوان العربي، الرابط، والمحتوى العربي. الرابط يقبل حروفًا إنجليزية صغيرة وأرقامًا وشرطات." } as const;
  }

  const contentAr = sanitizeArticleHtml(parsed.data.contentAr);
  const sanitizedEnglish = parsed.data.contentEn ? sanitizeArticleHtml(parsed.data.contentEn) : null;
  const contentEn = sanitizedEnglish && articleHtmlText(sanitizedEnglish) ? sanitizedEnglish : null;
  if (articleHtmlText(contentAr).length < 20) {
    return { error: "اكتب محتوى عربيًا للمقال لا يقل عن 20 حرفًا." } as const;
  }

  if (parsed.data.coverImage) {
    try {
      const url = new URL(parsed.data.coverImage);
      const cloudName = process.env.CLOUDINARY_CLOUD_NAME || "cin4fdsx";
      if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(`/${cloudName}/image/upload/`)) {
        return { error: "صورة المقال يجب أن تكون رابطًا آمنًا من Cloudinary الخاص بالمتجر." } as const;
      }
    } catch {
      return { error: "رابط صورة المقال غير صالح." } as const;
    }
  }

  const data = parsed.data;
  return {
    data: {
      slug: data.slug,
      titleAr: data.titleAr,
      titleEn: data.titleEn || null,
      excerptAr: data.excerptAr || null,
      excerptEn: data.excerptEn || null,
      contentAr,
      contentEn,
      coverImage: data.coverImage || null,
      metaTitleAr: data.metaTitleAr || null,
      metaTitleEn: data.metaTitleEn || null,
      metaDescriptionAr: data.metaDescriptionAr || null,
      metaDescriptionEn: data.metaDescriptionEn || null,
      isPublished: data.isPublished,
    },
  } as const;
}

function revalidateArticles() {
  revalidatePath("/articles", "page");
  revalidatePath("/en/articles", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/articles");
}

function formError(error: unknown) {
  if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
    return "الرابط مستخدم لمقال آخر. اختر رابطًا مختلفًا.";
  }

  console.error("Article save failed:", error);
  return "تعذر حفظ المقال الآن. حاول مرة أخرى.";
}

export async function createArticle(_state: ArticleFormState, formData: FormData): Promise<ArticleFormState> {
  await assertAdmin();
  const parsed = parseArticle(formData);
  const data = parsed.data;
  if (!data) return { error: parsed.error ?? "راجع بيانات المقال وحاول مرة أخرى." };

  try {
    await prisma.article.create({
      data: {
        ...data,
        publishedAt: data.isPublished ? new Date() : null,
      },
    });
  } catch (error) {
    return { error: formError(error) };
  }

  revalidateArticles();
  redirect("/admin/articles");
}

export async function updateArticle(articleId: string, _state: ArticleFormState, formData: FormData): Promise<ArticleFormState> {
  await assertAdmin();
  const parsed = parseArticle(formData);
  const data = parsed.data;
  if (!data) return { error: parsed.error ?? "راجع بيانات المقال وحاول مرة أخرى." };

  try {
    const current = await prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true, isPublished: true, publishedAt: true },
    });
    if (!current) return { error: "المقال غير موجود." };

    await prisma.article.update({
      where: { id: articleId },
      data: {
        ...data,
        publishedAt: data.isPublished
          ? current.isPublished && current.publishedAt
            ? current.publishedAt
            : new Date()
          : null,
      },
    });
  } catch (error) {
    return { error: formError(error) };
  }

  revalidateArticles();
  redirect("/admin/articles");
}

export async function deleteArticle(articleId: string) {
  await assertAdmin();
  if (!articleId) throw new Error("INVALID_ARTICLE_ID");

  await prisma.article.delete({ where: { id: articleId } });
  revalidateArticles();
}
