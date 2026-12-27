"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowRight, Save } from "lucide-react";
import { createArticle, updateArticle, type ArticleFormState } from "./actions";
import ArticleCoverUpload from "./ArticleCoverUpload";
import ArticleRichTextEditor from "./ArticleRichTextEditor";

export type EditableArticle = {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string | null;
  excerptAr: string | null;
  excerptEn: string | null;
  contentAr: string;
  contentEn: string | null;
  coverImage: string | null;
  metaTitleAr: string | null;
  metaTitleEn: string | null;
  metaDescriptionAr: string | null;
  metaDescriptionEn: string | null;
  isPublished: boolean;
};

const initialState: ArticleFormState = { error: "" };
const inputClass = "mt-2 w-full rounded-xl border border-neutral-200 bg-[#faf9f7] px-4 py-3 text-sm outline-none transition focus:border-[#a66d36]";
const labelClass = "block text-sm font-bold text-[#171411]";

export default function ArticleForm({ article }: { article?: EditableArticle }) {
  const action = article ? updateArticle.bind(null, article.id) : createArticle;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <main dir="rtl" className="mx-auto max-w-5xl space-y-6 pb-12">
      <div>
        <Link href="/admin/articles" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-[#a66d36]"><ArrowRight size={17} />رجوع للمقالات</Link>
        <h1 className="mt-5 text-2xl font-extrabold">{article ? "تعديل المقال" : "إضافة مقال جديد"}</h1>
        <p className="mt-1 text-sm text-neutral-500">اكتب المقال بالعربية، ويمكنك إضافة نسخة إنجليزية وتحسينات الظهور في البحث.</p>
      </div>

      <form action={formAction} className="space-y-5">
        <section className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
          <h2 className="mb-5 text-lg font-extrabold">المحتوى العربي</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>عنوان المقال *<input name="titleAr" required minLength={3} maxLength={200} defaultValue={article?.titleAr ?? ""} className={inputClass} /></label>
            <label className={labelClass}>الرابط (بالإنجليزية) *<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" dir="ltr" defaultValue={article?.slug ?? ""} className={inputClass} placeholder="choose-your-fragrance" /></label>
            <label className={`${labelClass} sm:col-span-2`}>نبذة قصيرة<textarea name="excerptAr" rows={2} maxLength={500} defaultValue={article?.excerptAr ?? ""} className={inputClass} /></label>
          </div>
          <div className="mt-5">
            <p className={labelClass}>نص المقال *</p>
            <p className="mt-1 text-xs text-neutral-500">حدّد النص ثم استخدم الأدوات للتنسيق أو إدراج رابط.</p>
            <div className="mt-2"><ArticleRichTextEditor name="contentAr" label="محتوى المقال العربي" direction="rtl" initialContent={article?.contentAr ?? ""} /></div>
          </div>
        </section>

        <section className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
          <h2 className="mb-5 text-lg font-extrabold">English version</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>Article title<input name="titleEn" dir="ltr" maxLength={200} defaultValue={article?.titleEn ?? ""} className={inputClass} /></label>
            <label className={`${labelClass} sm:col-span-2`}>Short excerpt<textarea name="excerptEn" dir="ltr" rows={2} maxLength={500} defaultValue={article?.excerptEn ?? ""} className={inputClass} /></label>
          </div>
          <div className="mt-5">
            <p className={labelClass}>Article content</p>
            <div className="mt-2"><ArticleRichTextEditor name="contentEn" label="English article content" direction="ltr" initialContent={article?.contentEn ?? ""} /></div>
          </div>
        </section>

        <section className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
          <h2 className="mb-5 text-lg font-extrabold">الصورة وإعدادات البحث</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><p className={labelClass}>صورة الغلاف</p><div className="mt-2"><ArticleCoverUpload initialUrl={article?.coverImage ?? ""} /></div></div>
            <label className={labelClass}>عنوان SEO بالعربية<input name="metaTitleAr" maxLength={255} defaultValue={article?.metaTitleAr ?? ""} className={inputClass} /></label>
            <label className={labelClass}>SEO title in English<input name="metaTitleEn" dir="ltr" maxLength={255} defaultValue={article?.metaTitleEn ?? ""} className={inputClass} /></label>
            <label className={labelClass}>وصف SEO بالعربية<textarea name="metaDescriptionAr" rows={3} maxLength={500} defaultValue={article?.metaDescriptionAr ?? ""} className={inputClass} /></label>
            <label className={labelClass}>SEO description in English<textarea name="metaDescriptionEn" dir="ltr" rows={3} maxLength={500} defaultValue={article?.metaDescriptionEn ?? ""} className={inputClass} /></label>
          </div>
          <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold"><input type="checkbox" name="isPublished" defaultChecked={article?.isPublished ?? false} className="h-5 w-5 accent-[#a66d36]" />نشر المقال على الموقع</label>
        </section>

        {state.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">{state.error}</p>}
        <div className="sticky bottom-0 z-10 flex justify-end border-t border-black/10 bg-[#f7f5f1]/95 py-3 backdrop-blur-sm sm:static sm:border-0 sm:bg-transparent">
          <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#171411] px-7 text-sm font-bold text-white hover:bg-[#352b23] disabled:cursor-wait disabled:opacity-50"><Save size={18} />{pending ? "جارٍ الحفظ..." : article ? "حفظ التعديلات" : "حفظ المقال"}</button>
        </div>
      </form>
    </main>
  );
}
