
import type { Metadata } from "next";

import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import ProductsPageContent from "@/app/components/product/ProductsPageContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "كل العطور",
  description:
    "تسوق مجموعة مختارة من العطور الرجالية والحريمية والشرقية من وسامة برفيوم.",

  alternates: {
    canonical: "/products",
    languages: {
      "ar-EG": "/products",
      en: "/en/products",
      "x-default": "/products",
    },
  },
};

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    sort?: string | string[];
  }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  const query =
    typeof params.q === "string"
      ? params.q
      : "";

  const category =
    typeof params.category === "string"
      ? params.category
      : "";

  const sort =
    typeof params.sort === "string"
      ? params.sort
      : "newest";

  return (
    <>
      <Header locale="ar" />

      <ProductsPageContent
        locale="ar"
        query={query}
        category={category}
        sort={sort}
      />

      <Footer locale="ar" />
    </>
  );
}
