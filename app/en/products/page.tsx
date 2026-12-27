
import type { Metadata } from "next";

import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import ProductsPageContent from "@/app/components/product/ProductsPageContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Perfumes",
  description:
    "Shop men's, women's and oriental fragrances at Wasama Perfume.",

  alternates: {
    canonical: "/en/products",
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

export default async function EnglishProductsPage({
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
    <div lang="en" dir="ltr" className="en-page">
      <Header locale="en" />

      <ProductsPageContent
        locale="en"
        query={query}
        category={category}
        sort={sort}
      />

      <Footer locale="en" />
    </div>
  );
}
