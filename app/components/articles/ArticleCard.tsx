import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, BookOpen } from "lucide-react";
import { isArticleCoverImage } from "@/lib/articles";

type ArticleCardProps = {
  article: {
    slug: string;
    title: string;
    excerpt: string | null;
    coverImage: string | null;
    publishedAt: Date | null;
  };
  locale: "ar" | "en";
};

export default function ArticleCard({ article, locale }: ArticleCardProps) {
  const isArabic = locale === "ar";

  return (
    <article className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_14px_50px_-36px_rgba(35,25,15,.42)] transition hover:-translate-y-1 hover:shadow-[0_20px_60px_-34px_rgba(35,25,15,.35)]">
      <Link href={`${isArabic ? "" : "/en"}/articles/${encodeURIComponent(article.slug)}`} className="block">
        <div className="relative aspect-[1.65] overflow-hidden bg-[linear-gradient(135deg,#352a20,#a66d36_55%,#e0c59f)]">
          {isArticleCoverImage(article.coverImage) ? (
            <Image
              src={article.coverImage!}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white/85">
              <BookOpen size={50} strokeWidth={1.1} />
            </div>
          )}
          <span className="absolute bottom-4 start-4 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-xs font-bold text-white backdrop-blur">
            {isArabic ? "دليل العطور" : "Fragrance journal"}
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-bold text-[#a66d36]">
            {article.publishedAt
              ? article.publishedAt.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : isArabic
                ? "مقال جديد"
                : "Journal"}
          </p>
          <h2 className="mt-3 text-xl font-extrabold leading-9 text-[#171411]">{article.title}</h2>
          <p className="mt-2 line-clamp-3 text-sm leading-7 text-neutral-600">{article.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#a66d36]">
            {isArabic ? "اقرأ المقال" : "Read article"}
            <ArrowUpLeft size={17} className={isArabic ? "" : "rotate-180"} />
          </span>
        </div>
      </Link>
    </article>
  );
}
