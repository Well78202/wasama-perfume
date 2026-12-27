import type { Metadata } from "next";

import ProductDetailsPage from "@/app/components/product/ProductDetailsPage";
import {
  canonicalProductSlug,
  removeStoreSuffix,
} from "@/lib/seo-metadata";
import { prisma } from "@/lib/prisma";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: {
      slug,
    },

    select: {
      nameEn: true,
      descriptionEn: true,
      metaTitleEn: true,
      metaDescriptionEn: true,

      images: {
        orderBy: {
          sortOrder: "asc",
        },
        take: 1,
      },
    },
  });

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const title = removeStoreSuffix(
    product.metaTitleEn?.trim() || product.nameEn,
    "Wasama Perfume",
  );
  const description =
    product.metaDescriptionEn?.trim() ||
    product.descriptionEn?.trim() ||
    undefined;
  const canonicalSlug = canonicalProductSlug(slug);
  const canonicalPath = `/en/products/${encodeURIComponent(canonicalSlug)}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalPath,

      languages: {
        "ar-EG": `/products/${encodeURIComponent(canonicalSlug)}`,
        en: `/en/products/${encodeURIComponent(canonicalSlug)}`,
      },
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Wasama Perfume",
      title,
      description,
      url: canonicalPath,

      images: product.images[0]?.url
        ? [{ url: product.images[0].url, alt: product.nameEn }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.images[0]?.url ? [product.images[0].url] : undefined,
    },
  };
}

export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  return (
    <ProductDetailsPage
      locale="en"
      slug={slug}
    />
  );
}
