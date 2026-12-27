import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import DeleteArticleButton from "./DeleteArticleButton";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  await requireAdmin();
  const articles = await prisma.article.findMany({ orderBy: [{ updatedAt: "desc" }] });

  return (
    <main dir="rtl" className="mx-auto max-w-6xl space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-[#f3e8d8] p-3 text-[#a66d36]"><FileText size={23} /></span>
          <div><h1 className="text-2xl font-extrabold">المقالات</h1><p className="mt-1 text-sm text-neutral-500">إدارة مقالات المتجر وحالة نشرها.</p></div>
        </div>
        <Link href="/admin/articles/new" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#171411] px-5 text-sm font-bold text-white transition hover:bg-[#352b23]"><Plus size={18} />إضافة مقال</Link>
      </div>

      <section className="overflow-hidden rounded-2xl border border-black/5 bg-white">
        {articles.length ? (
          <div className="divide-y divide-black/5">
            {articles.map((article) => (
              <div key={article.id} className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-extrabold">{article.titleAr}</h2>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${article.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-neutral-100 text-neutral-600"}`}>
                      {article.isPublished ? "منشور" : "مسودة"}
                    </span>
                  </div>
                  <p dir="ltr" className="mt-1 truncate text-xs text-neutral-500">/articles/{article.slug}</p>
                  <p className="mt-1 text-xs text-neutral-400">آخر تعديل: {article.updatedAt.toLocaleDateString("ar-EG", { year: "numeric", month: "short", day: "numeric" })}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/articles/${article.id}/edit`} className="inline-flex min-h-9 items-center rounded-lg border border-black/10 px-3 text-xs font-bold hover:border-[#a66d36] hover:text-[#a66d36]">تعديل</Link>
                  <DeleteArticleButton articleId={article.id} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center"><FileText className="mx-auto text-[#a66d36]" size={35} /><p className="mt-4 font-bold">لا توجد مقالات بعد.</p><Link href="/admin/articles/new" className="mt-4 inline-flex text-sm font-bold text-[#a66d36] hover:underline">أضف أول مقال</Link></div>
        )}
      </section>
    </main>
  );
}
