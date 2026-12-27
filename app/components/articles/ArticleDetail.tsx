import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { isArticleCoverImage } from "@/lib/articles";

type ArticleDetailProps = {
  article: {
    slug: string;
    title: string;
    excerpt: string | null;
    content: string;
    coverImage: string | null;
    publishedAt: Date | null;
  };
  locale: "ar" | "en";
};

export default function ArticleDetail({ article, locale }: ArticleDetailProps) {
  const isArabic = locale === "ar";

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className="min-h-[65vh] bg-[#fbf9f6]">
      <article className="mx-auto max-w-4xl px-5 py-10 sm:py-16">
        <Link href={isArabic ? "/articles" : "/en/articles"} className="inline-flex items-center gap-2 text-sm font-bold text-[#a66d36] hover:underline">
          <ArrowRight size={17} className={isArabic ? "rotate-180" : ""} />
          {isArabic ? "كل المقالات" : "All articles"}
        </Link>
        <header className="mt-7">
          <p className="text-sm font-bold text-[#a66d36]">{isArabic ? "مجلة وسامة للعطور" : "Wasama fragrance journal"}</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.45] text-[#171411] sm:text-5xl">{article.title}</h1>
          {article.publishedAt && <p className="mt-4 text-sm text-neutral-500">{article.publishedAt.toLocaleDateString(isArabic ? "ar-EG" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</p>}
          {article.excerpt && <p className="mt-5 text-base leading-8 text-neutral-600 sm:text-lg">{article.excerpt}</p>}
        </header>

        <div className="relative mt-8 aspect-[1.8] overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#352a20,#a66d36_55%,#e0c59f)]">
          {isArticleCoverImage(article.coverImage) ? (
            <Image src={article.coverImage!} alt={article.title} fill priority sizes="(max-width: 768px) 100vw, 896px" className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white/85"><BookOpen size={58} strokeWidth={1.1} /></div>
          )}
        </div>

        <div
          className="article-rich-content mt-9 text-base leading-9 text-[#39342e] sm:text-lg sm:leading-10"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </main>
  );
}
