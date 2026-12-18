"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Save, ArrowRight, PackagePlus } from "lucide-react";

import { createProduct, updateProduct, type ProductFormState } from "./actions";

import ProductImages from "./ProductImages";

type Option = {
  id: string;
  nameAr: string;
};

export type EditableProduct = {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  sku: string | null;
  descriptionAr: string | null;
  descriptionEn: string | null;
  metaTitleAr: string | null;
  metaTitleEn: string | null;
  metaDescriptionAr: string | null;
  metaDescriptionEn: string | null;
  price: string;
  oldPrice: string | null;
  volume: number | null;
  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  bostaProductId: string | null;
  bostaSyncedAt: string | null;
  categoryId: string;
  isActive: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  imageUrls: string[];
};

type Props = {
  categories: Option[];
  product?: EditableProduct;
  bostaSyncEnabled: boolean;
};

const initialState: ProductFormState = {
  error: "",
};

const inputClass =
  "mt-2 h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-[#faf9f7] px-4 text-sm outline-none transition focus:border-[#a66d36]";

const labelClass = "block min-w-0 text-sm font-bold text-[#171411]";

export default function ProductForm({ categories, product, bostaSyncEnabled }: Props) {
  const action = product ? updateProduct.bind(null, product.id) : createProduct;

  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <main dir="rtl" className="mx-auto max-w-4xl pb-24 sm:pb-8">
      {/* Page Header */}
      <div className="mb-7">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 transition hover:text-[#a66d36]"
        >
          <ArrowRight size={17} />
          رجوع للمنتجات
        </Link>

        <div className="mt-5 flex items-center gap-3">
          <div className="rounded-xl bg-[#f3e8d8] p-3 text-[#a66d36]">
            <PackagePlus size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">{product ? "تعديل المنتج" : "إضافة منتج جديد"}</h1>

            <p className="mt-1 text-xs text-neutral-500">أدخل بيانات المنتج بالعربي والإنجليزي</p>
          </div>
        </div>
      </div>

      <form action={formAction} className="space-y-5">
        {/* Basic Information */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <h2 className="mb-6 text-lg font-extrabold">المعلومات الأساسية</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              اسم المنتج بالعربي *
              <input
                name="nameAr"
                required
                minLength={2}
                defaultValue={product?.nameAr}
                className={inputClass}
                placeholder="مثال: عطر وسامة"
              />
            </label>

            <label className={labelClass}>
              اسم المنتج بالإنجليزي *
              <input
                name="nameEn"
                required
                minLength={2}
                dir="ltr"
                defaultValue={product?.nameEn}
                className={inputClass}
                placeholder="Wasama Perfume"
              />
            </label>

            <label className={labelClass}>
              رابط المنتج (Slug) *
              <input
                name="slug"
                required
                dir="ltr"
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                defaultValue={product?.slug}
                className={inputClass}
                placeholder="wasama-perfume"
              />
            </label>

            <label className={labelClass}>
              كود المنتج (SKU)
              <input
                name="sku"
                dir="ltr"
                defaultValue={product?.sku ?? ""}
                readOnly={Boolean(product?.bostaProductId || product?.bostaSyncedAt)}
                className={inputClass}
                placeholder="اتركه فارغًا لاستخدام كود المنتج تلقائيًا"
              />
            </label>

            <label className={labelClass}>
              الوصف بالعربي
              <textarea
                name="descriptionAr"
                rows={4}
                defaultValue={product?.descriptionAr ?? ""}
                className={`${inputClass} h-auto min-h-28 py-3`}
                placeholder="اكتب وصف المنتج بالعربي..."
              />
            </label>

            <label className={labelClass}>
              الوصف بالإنجليزي
              <textarea
                name="descriptionEn"
                rows={4}
                dir="ltr"
                defaultValue={product?.descriptionEn ?? ""}
                className={`${inputClass} h-auto min-h-28 py-3`}
                placeholder="Product description..."
              />
            </label>
          </div>
        </section>

        {/* SEO Settings */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <div className="mb-6">
            <h2 className="text-lg font-extrabold">تحسين محركات البحث SEO</h2>
            <p className="mt-1 text-xs text-neutral-500">إعدادات ظهور المنتج في نتائج بحث Google بالعربي والإنجليزي</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="font-bold text-[#a66d36]">SEO بالعربي</h3>

              <label className={labelClass}>
                عنوان SEO بالعربي
                <input
                  name="metaTitleAr"
                  maxLength={255}
                  defaultValue={product?.metaTitleAr ?? ""}
                  className={inputClass}
                  placeholder="عطر جوتشي بامبو | وسامة برفيوم"
                />
              </label>

              <label className={labelClass}>
                وصف Meta بالعربي
                <textarea
                  name="metaDescriptionAr"
                  rows={4}
                  maxLength={500}
                  defaultValue={product?.metaDescriptionAr ?? ""}
                  className={`${inputClass} h-auto py-3`}
                  placeholder="وصف مختصر وجذاب للمنتج..."
                />
              </label>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-[#a66d36]">English SEO</h3>

              <label className={labelClass}>
                English SEO Title
                <input
                  name="metaTitleEn"
                  dir="ltr"
                  maxLength={255}
                  defaultValue={product?.metaTitleEn ?? ""}
                  className={inputClass}
                  placeholder="Gucci Bamboo | Wasama Perfume"
                />
              </label>

              <label className={labelClass}>
                English Meta Description
                <textarea
                  name="metaDescriptionEn"
                  rows={4}
                  dir="ltr"
                  maxLength={500}
                  defaultValue={product?.metaDescriptionEn ?? ""}
                  className={`${inputClass} h-auto py-3`}
                  placeholder="Discover this fragrance..."
                />
              </label>
            </div>
          </div>
        </section>

        {/* Prices */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <h2 className="mb-6 text-lg font-extrabold">الأسعار</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              السعر بالجنيه *
              <input
                name="price"
                type="number"
                min="0.01"
                max="99999999.99"
                step="0.01"
                required
                dir="ltr"
                defaultValue={product?.price}
                className={inputClass}
                placeholder="500"
              />
            </label>

            <label className={labelClass}>
              حجم العطر (مللي)
              <input
                name="volume"
                type="number"
                min="1"
                max="10000"
                step="1"
                dir="ltr"
                defaultValue={product?.volume ?? ""}
                className={inputClass}
                placeholder="100"
              />
              <span className="mt-1 block text-xs font-normal text-neutral-500">
                مثال: 30 أو 50 أو 100 مل — اتركه فارغًا إذا لم يكن محددًا
              </span>
            </label>

            <label className={labelClass}>
              السعر قبل الخصم
              <input
                name="oldPrice"
                type="number"
                min="0.01"
                max="99999999.99"
                step="0.01"
                dir="ltr"
                defaultValue={product?.oldPrice ?? ""}
                className={inputClass}
                placeholder="650"
              />
            </label>
          </div>
        </section>

        {/* Bosta fulfillment measurements */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <h2 className="mb-2 text-lg font-extrabold">بيانات بوسطة</h2>
          <p className="mb-6 text-sm text-neutral-500">
            أدخل وزن المنتج بالجرام وأبعاده بالسنتيمتر لعرضه في كتالوج بوسطة وحساب الشحن.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { name: "weight", label: "الوزن (جرام)", value: product?.weight },
              { name: "length", label: "الطول (سم)", value: product?.length },
              { name: "width", label: "العرض (سم)", value: product?.width },
              { name: "height", label: "الارتفاع (سم)", value: product?.height },
            ].map((measurement) => (
              <label key={measurement.name} className={labelClass}>
                {measurement.label} *
                <input
                  name={measurement.name}
                  type="number"
                  min="1"
                  max={measurement.name === "weight" ? "999999" : "9999"}
                  step="1"
                  required={bostaSyncEnabled}
                  dir="ltr"
                  defaultValue={measurement.value ?? ""}
                  className={inputClass}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Category */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <h2 className="mb-6 text-lg font-extrabold">التصنيف</h2>

          <label className={labelClass}>
            التصنيف *
            <select name="categoryId" required defaultValue={product?.categoryId ?? ""} className={inputClass}>
              <option value="">اختر التصنيف</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.nameAr}
                </option>
              ))}
            </select>
          </label>
        </section>

        {/* Product Images */}
        <ProductImages initialImages={product?.imageUrls ?? []} />

        {/* Display Settings */}
        <section className="rounded-2xl border border-black/5 bg-white p-4 sm:p-7">
          <h2 className="mb-5 text-lg font-extrabold">إعدادات العرض</h2>

          <div className="space-y-5">
            {[
              {
                name: "isActive",
                label: "المنتج نشط ويظهر في المتجر",
                checked: product?.isActive ?? true,
              },
              {
                name: "isFeatured",
                label: "منتج مميز",
                checked: product?.isFeatured ?? false,
              },
              {
                name: "isBestSeller",
                label: "الأكثر مبيعًا",
                checked: product?.isBestSeller ?? false,
              },
            ].map((item) => (
              <label key={item.name} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold">
                <input
                  type="checkbox"
                  name={item.name}
                  defaultChecked={item.checked}
                  className="h-5 w-5 accent-[#a66d36]"
                />

                {item.label}
              </label>
            ))}
          </div>
        </section>

        {/* Errors */}
        {state.error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
            {state.error}
          </p>
        )}

        {/* Save Button */}
        <div className="sticky bottom-0 z-10 -mx-4 border-t border-black/10 bg-[#f7f5f1]/95 px-4 py-3 backdrop-blur-sm sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
          <button
            type="submit"
            disabled={pending || categories.length === 0}
            className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#171411] px-6 font-bold text-white transition hover:bg-[#352b23] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Save size={19} className="text-[#d5a86e]" />

            {pending ? "جاري الحفظ..." : product ? "حفظ التعديلات" : "إضافة المنتج"}
          </button>
        </div>
      </form>
    </main>
  );
}
