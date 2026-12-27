import type { Metadata } from "next";
import SiteLayout from "@/app/components/layout/SiteLayout";
import ArticlesIndex from "@/app/components/articles/ArticlesIndex";
import { getPublishedArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "مقالات العطور",
  description: "نصائح وأفكار تساعدك على اكتشاف العطور واختيار الرائحة المناسبة لك.",
  alternates: { canonical: "/articles", languages: { "ar-EG": "/articles", en: "/en/articles" } },
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles("ar");

  return (
    <SiteLayout locale="ar">
      <ArticlesIndex articles={articles} locale="ar" />
    </SiteLayout>
  );
}
