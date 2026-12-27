import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import ArticleCard from "./ArticleCard";

type Article = Parameters<typeof ArticleCard>[0]["article"];

export default function ArticlesIndex({ articles, locale }: { articles: Article[]; locale: "ar" | "en" }) {
  const isArabic = locale === "ar";

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className="min-h-[65vh] bg-[#fbf9f6]">
      <section className="relative overflow-hidden bg-[#171411] text-white">
        <div className="absolute -end-24 -top-28 h-80 w-80 rounded-full border border-[#d5a86e]/20" />
        <div className="absolute -end-12 -top-16 h-56 w-56 rounded-full border border-[#d5a86e]/20" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
          <p className="flex items-center gap-2 text-sm font-bold text-[#d5a86e]"><BookOpenText size={17} />{isArabic ? "من عالم العطور" : "From the world of fragrance"}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{isArabic ? "حكايات ونصائح عطرية" : "Fragrance stories and guides"}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">{isArabic ? "اكتشف طرق اختيار العطر، وتنسيق الروائح، والعناية بتجربتك العطرية." : "Explore practical ideas for choosing a fragrance, combining scents, and enjoying your fragrance routine."}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-[#a66d36]">{isArabic ? "مجلة وسامة" : "Wasama journal"}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#171411] sm:text-3xl">{isArabic ? "أحدث المقالات" : "Latest articles"}</h2>
          </div>
          <Link href={isArabic ? "/products" : "/en/products"} className="hidden items-center gap-2 text-sm font-bold text-[#a66d36] sm:inline-flex">
            {isArabic ? "اكتشف العطور" : "Explore fragrances"}<ArrowRight size={16} className={isArabic ? "rotate-180" : ""} />
          </Link>
        </div>

        {articles.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} locale={locale} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#a66d36]/30 bg-white px-6 py-16 text-center">
            <BookOpenText className="mx-auto text-[#a66d36]" size={36} />
            <p className="mt-4 font-bold text-neutral-700">{isArabic ? "المقالات الجديدة قريبًا" : "New articles are coming soon"}</p>
          </div>
        )}
      </section>
    </main>
  );
}
