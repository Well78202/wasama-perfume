
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q")?.trim().slice(0, 100);
    const locale = request.nextUrl.searchParams.get("locale");

    if (!q || q.length < 1) {
      return NextResponse.json([]);
    }

    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          {
            nameAr: {
              contains: q,
              mode: "insensitive",
            },
          },
          {
            nameEn: {
              contains: q,
              mode: "insensitive",
            },
          },
        ],
      },
      select: {
        id: true,
        nameAr: true,
        nameEn: true,
        slug: true,
        price: true,
        images: {
          orderBy: {
            sortOrder: "asc",
          },
          take: 1,
          select: {
            url: true,
          },
        },
      },
      take: 7,
    });

    const results = products.map((product) => ({
      id: product.id,
      name: locale === "ar" ? product.nameAr : product.nameEn,
      slug: product.slug,
      price: Number(product.price),
      image: product.images[0]?.url ?? "/images/products/placeholder.jpg",
    }));

    return NextResponse.json(results);
  } catch (error) {
    console.error("Product search error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
