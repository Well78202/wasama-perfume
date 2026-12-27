import type { Metadata } from "next";
import SiteLayout from "@/app/components/layout/SiteLayout";
import ArticlesIndex from "@/app/components/articles/ArticlesIndex";
import { getPublishedArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fragrance Journal",
  description: "Guides and ideas to help you explore fragrances and find the right scent for you.",
  alternates: { canonical: "/en/articles", languages: { "ar-EG": "/articles", en: "/en/articles" } },
};

export default async function EnglishArticlesPage() {
  const articles = await getPublishedArticles("en");

  return (
    <SiteLayout locale="en">
      <ArticlesIndex articles={articles} locale="en" />
    </SiteLayout>
  );
}
