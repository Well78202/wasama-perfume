import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { canonicalProductSlug } from "@/lib/seo-metadata";
import { buildMetaProductCatalogXml } from "@/lib/meta-product-catalog";

export const runtime = "nodejs";
export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://wasamaperfume-eg.store";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { id: "asc" },
      select: {
        id: true,
        slug: true,
        nameAr: true,
        descriptionAr: true,
        metaDescriptionAr: true,
        price: true,
        oldPrice: true,
        images: {
          orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
          take: 1,
          select: { url: true },
        },
      },
    });

    const xml = buildMetaProductCatalogXml(
      products.flatMap((product) => {
        const primaryImage = product.images[0]?.url;
        if (!primaryImage) return [];

        return [{
          // Pixel and CAPI content_ids currently use product slugs.
          id: product.slug,
          title: product.nameAr,
          description: product.descriptionAr?.trim() || product.metaDescriptionAr?.trim() || product.nameAr,
          price: product.price.toFixed(2),
          ...(product.oldPrice?.gt(product.price)
            ? { salePrice: product.oldPrice.toFixed(2) }
            : {}),
          linkPath: `/products/${encodeURIComponent(canonicalProductSlug(product.slug))}`,
          imageUrl: primaryImage,
        }];
      }),
      SITE_URL,
    );

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Product catalog is temporarily unavailable" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
