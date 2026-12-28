
import type { MetadataRoute } from "next";
import { isCanonicalProductSlug } from "@/lib/seo-metadata";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://wasamaperfume-eg.store"
).replace(/\/+$/, "");

function absoluteImageUrl(imageUrl: string): string {
  return /^https?:\/\//i.test(imageUrl)
    ? imageUrl
    : new URL(imageUrl, "https://wasamaperfume-eg.store").toString();
}

function localizedEntry(
  path: string,
  lastModified: Date,
  changeFrequency: "daily" | "weekly" | "monthly" = "weekly",
  priority = 0.7,
  images?: string[],
): MetadataRoute.Sitemap {
  const arUrl = `${SITE_URL}${path}`;
  const enUrl = path === "/" ? `${SITE_URL}/en` : `${SITE_URL}/en${path}`;

  const common = {
    lastModified,
    changeFrequency,
    priority,

    alternates: {
      languages: {
        "ar-EG": arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
  };

  return [
    {
      url: arUrl,
      ...common,
      ...(images?.length ? { images } : {}),
    },
    {
      url: enUrl,
      ...common,
      ...(images?.length ? { images } : {}),
    },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // ================= FETCH ACTIVE PRODUCTS & CATEGORIES =================

  const [products, categories, articles] = await Promise.all([
    prisma.product.findMany({
      where: {
        isActive: true,
      },

      select: {
        slug: true,
        updatedAt: true,
        images: {
          orderBy: { sortOrder: "asc" },
          select: { url: true },
        },
      },
    }),

    prisma.category.findMany({
      where: {
        isActive: true,
      },

      select: {
        slug: true,
        updatedAt: true,
      },
    }),

    prisma.article.findMany({
      where: { isPublished: true },
      select: {
        slug: true,
        updatedAt: true,
        coverImage: true,
      },
    }),
  ]);

  const now = new Date();

  // ================= STATIC PAGES =================

  const staticPages: MetadataRoute.Sitemap = [
    ...localizedEntry("/", now, "daily", 1),
    ...localizedEntry("/products", now, "daily", 0.9),
    ...localizedEntry("/categories", now, "weekly", 0.8),
    ...localizedEntry("/about", now, "monthly", 0.5),
    ...localizedEntry("/contact", now, "monthly", 0.5),
    ...localizedEntry("/shipping", now, "monthly", 0.4),
    ...localizedEntry("/returns", now, "monthly", 0.4),
    ...localizedEntry("/privacy-policy", now, "monthly", 0.3),
    ...localizedEntry("/terms", now, "monthly", 0.3),
    ...localizedEntry("/offers", now, "weekly", 0.7),
    ...localizedEntry("/articles", now, "weekly", 0.7),
  ];

  // ================= PRODUCT PAGES =================

  const productPages = products
    .filter((product) => isCanonicalProductSlug(product.slug))
    .flatMap((product) =>
      localizedEntry(
        `/products/${encodeURIComponent(product.slug)}`,
        product.updatedAt,
        "weekly",
        0.8,
        product.images.map((image) => absoluteImageUrl(image.url)),
      )
    );

  // ================= CATEGORY PAGES =================

  const categoryPages = categories.flatMap((category) =>
    localizedEntry(
      `/categories/${encodeURIComponent(category.slug)}`,
      category.updatedAt,
      "weekly",
      0.8
    )
  );

  const articlePages = articles.flatMap((article) =>
    localizedEntry(
      `/articles/${encodeURIComponent(article.slug)}`,
      article.updatedAt,
      "monthly",
      0.6,
      article.coverImage ? [absoluteImageUrl(article.coverImage)] : undefined,
    )
  );

  // ================= FINAL SITEMAP =================

  return [
    ...staticPages,
    ...productPages,
    ...categoryPages,
    ...articlePages,
  ];
}
