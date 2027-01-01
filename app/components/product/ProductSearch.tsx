
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, Loader2 } from "lucide-react";
import type { Locale } from "@/lib/translations";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
};

type ProductSearchProps = {
  locale: Locale;
  initialQuery?: string;
};

export default function ProductSearch({
  locale,
  initialQuery = "",
}: ProductSearchProps) {
  const router = useRouter();
  const isArabic = locale === "ar";

  const [query, setQuery] = useState(initialQuery);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const productsPath = isArabic ? "/products" : "/en/products";

  useEffect(() => {
    const value = query.trim();

    if (!value) {
      setProducts([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/products/search?q=${encodeURIComponent(value)}&locale=${locale}`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("Search failed");

        const data: Product[] = await response.json();

        setProducts(data);
        setOpen(true);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, locale]);

  const handleSubmit = () => {
    const value = query.trim();

    router.push(
      value
        ? `${productsPath}?q=${encodeURIComponent(value)}`
        : productsPath
    );

    setOpen(false);
  };

  const clearSearch = () => {
    setQuery("");
    setProducts([]);
    setOpen(false);
  };

  return (
    <div
      className="relative w-full max-w-md"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      {/* SEARCH INPUT */}

      <div className="relative">
        <Search
          size={18}
          className={`
            pointer-events-none absolute top-1/2
            -translate-y-1/2 text-[#a66d36]
            ${isArabic ? "right-4" : "left-4"}
          `}
        />

        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value.slice(0, 100));
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleSubmit();
            }

            if (event.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder={
            isArabic
              ? "ابحث عن عطرك المفضل..."
              : "Search perfumes..."
          }
          aria-label={isArabic ? "البحث عن العطور" : "Search perfumes"}
          className={`
            h-10 sm:h-11 w-full rounded-full
            border border-[#e4d7c6]
            bg-white text-sm text-[#171411]
            outline-none transition-all
            focus:border-[#a66d36]
            focus:ring-2 focus:ring-[#a66d36]/10
            ${isArabic ? "pr-11 pl-10" : "pl-11 pr-10"}
          `}
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label={isArabic ? "مسح البحث" : "Clear search"}
            className={`
              absolute top-1/2 flex h-7 w-7
              -translate-y-1/2 items-center justify-center
              rounded-full text-neutral-400
              hover:bg-neutral-100
              ${isArabic ? "left-2" : "right-2"}
            `}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* AUTOCOMPLETE DROPDOWN */}

      {open && query.trim() && (
        <div
          className={`
            absolute top-full z-100
            mt-3 w-[min(90vw,380px)]
            overflow-hidden rounded-2xl
            border border-[#eadfce]
            bg-white shadow-xl
            ${isArabic ? "right-0" : "left-0"}
          `}
          dir={isArabic ? "rtl" : "ltr"}
        >
          {/* LOADING */}

          {loading && (
            <div className="flex items-center justify-center gap-2 p-5 text-sm text-neutral-500">
              <Loader2 size={18} className="animate-spin text-[#a66d36]" />
              {isArabic ? "جاري البحث..." : "Searching..."}
            </div>
          )}

          {/* RESULTS */}

          {!loading && products.length > 0 && (
            <>
              <div className="border-b border-[#f0e9df] px-4 py-3">
                <p className="text-xs font-bold text-neutral-500">
                  {isArabic ? "المنتجات المقترحة" : "SUGGESTED PRODUCTS"}
                </p>
              </div>

              <div className="max-h-80 overflow-y-auto">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={
                      `${productsPath}/${product.slug}`
                    }
                    onClick={() => setOpen(false)}
                    className="
                      flex items-center gap-3
                      border-b border-[#f5f0e9]
                      px-4 py-3
                      transition-colors
                      last:border-0
                      hover:bg-[#fffaf3]
                    "
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#f8f5f0]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-[#171411]">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-sm font-bold text-[#a66d36]">
                        {product.price.toLocaleString(
                          isArabic ? "ar-EG" : "en-EG"
                        )}{" "}
                        {isArabic ? "ج.م" : "EGP"}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="
                  w-full border-t border-[#eadfce]
                  px-4 py-3 text-sm font-bold
                  text-[#a66d36] transition
                  hover:bg-[#fffaf3]
                "
              >
                {isArabic
                  ? "عرض كل نتائج البحث ←"
                  : "View all search results →"}
              </button>
            </>
          )}

          {/* EMPTY RESULTS */}

          {!loading && products.length === 0 && (
            <div className="px-4 py-7 text-center">
              <Search
                size={25}
                className="mx-auto mb-2 text-neutral-300"
              />

              <p className="text-sm font-semibold text-[#171411]">
                {isArabic
                  ? "مفيش منتجات مطابقة"
                  : "No matching products"}
              </p>

              <p className="mt-1 text-xs text-neutral-400">
                {isArabic
                  ? "جرب كلمة بحث تانية"
                  : "Try another search"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
