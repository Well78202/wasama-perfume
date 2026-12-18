"use client";

import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Plus, Search, Pencil, X, Truck, LoaderCircle } from "lucide-react";

import { saveShippingRate, toggleShippingRate, type ShippingActionState } from "./actions";

type Rate = {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  price: number;
  isActive: boolean;
};

type BostaCity = {
  id: string;
  name: string;
};

const initialState: ShippingActionState = {
  success: false,
};

const money = (n: number) =>
  new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
  }).format(n);

// ----------------------------------------
// Rate Form
// ----------------------------------------

function RateForm({ rate, cities, close }: { rate: Rate | null; cities: BostaCity[]; close: () => void }) {
  const router = useRouter();

  const [state, action, pending] = useActionState(saveShippingRate, initialState);

  const [active, setActive] = useState(rate?.isActive ?? true);

  const [cityId, setCityId] = useState(rate?.code ?? "");

  const [nameAr, setNameAr] = useState(rate?.nameAr ?? "");

  const [nameEn, setNameEn] = useState(rate?.nameEn ?? "");

  const selectedCity = cities.find((city) => city.id === cityId);

  useEffect(() => {
    if (state.success) {
      close();
      router.refresh();
    }
  }, [state.success, close, router]);

  const input =
    "mt-2 h-12 w-full rounded-xl border border-neutral-200 bg-white px-3 outline-none focus:border-[#a66d36] disabled:bg-neutral-100";

  function handleCityChange(value: string) {
    setCityId(value);

    const city = cities.find((item) => item.id === value);

    if (city) {
      // مصدر بيانات بوسطة الحالي يوفر اسم المدينة فقط.
      // يمكن تعديل الاسم الإنجليزي يدويًا عند الحاجة.
      setNameAr(city.name);
      setNameEn(city.name);
    } else {
      setNameAr("");
      setNameEn("");
    }
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-3" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={rate ? "تعديل سعر مدينة" : "إضافة مدينة للشحن"}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-7"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{rate ? "تعديل سعر شحن المدينة" : "إضافة مدينة للشحن"}</h2>

          <button
            type="button"
            onClick={close}
            disabled={pending}
            aria-label="إغلاق"
            className="rounded-lg p-2 hover:bg-neutral-100"
          >
            <X size={20} />
          </button>
        </div>

        <form action={action} className="space-y-4">
          <input type="hidden" name="id" value={rate?.id ?? ""} />

          <input type="hidden" name="code" value={cityId} />

          <input type="hidden" name="nameAr" value={nameAr} />

          <input type="hidden" name="nameEn" value={nameEn} />

          <input type="hidden" name="isActive" value={String(active)} />

          <label className="block text-sm font-bold">
            مدينة بوسطة *
            <select
              required
              value={cityId}
              onChange={(event) => handleCityChange(event.target.value)}
              disabled={pending || Boolean(rate)}
              className={input}
            >
              <option value="">اختر المدينة</option>

              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
            {rate && (
              <span className="mt-1 block text-xs font-normal text-neutral-500">
                لا يمكن تغيير المدينة لسجل موجود؛ أضف سجلًا جديدًا للمدينة الأخرى.
              </span>
            )}
          </label>

          <div className="rounded-xl bg-[#faf9f7] p-4">
            <p className="text-xs font-semibold text-neutral-500">Bosta City ID</p>

            <p dir="ltr" className="mt-1 break-all text-sm font-bold text-neutral-800">
              {cityId || "لم يتم اختيار مدينة"}
            </p>
          </div>

          <label className="block text-sm font-bold">
            اسم المدينة بالعربي *
            <input
              required
              minLength={2}
              maxLength={100}
              value={nameAr}
              onChange={(event) => setNameAr(event.target.value)}
              disabled={!cityId || pending}
              placeholder="اسم المدينة"
              className={input}
            />
          </label>

          <label className="block text-sm font-bold">
            اسم المدينة بالإنجليزي *
            <input
              required
              minLength={2}
              maxLength={100}
              value={nameEn}
              onChange={(event) => setNameEn(event.target.value)}
              disabled={!cityId || pending}
              placeholder="City name"
              dir="ltr"
              className={input}
            />
          </label>

          <label className="block text-sm font-bold">
            سعر الشحن بالجنيه *
            <input
              required
              type="number"
              min="0"
              max="999999"
              step="0.01"
              name="price"
              defaultValue={rate?.price ?? 0}
              dir="ltr"
              className={input}
            />
          </label>

          <label className="flex items-center gap-3 rounded-xl bg-[#faf9f7] p-4 text-sm font-bold">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
              className="h-5 w-5 accent-[#a66d36]"
            />
            الشحن متاح لهذه المدينة
          </label>

          {state.error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
              {state.error}
            </p>
          )}

          <button
            disabled={pending || !cityId || !selectedCity}
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#a66d36] px-5 font-bold text-white disabled:opacity-50"
          >
            {pending && <LoaderCircle size={17} className="animate-spin" />}

            {rate ? "حفظ التعديلات" : "إضافة المدينة"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------
// Shipping Manager
// ----------------------------------------

export default function ShippingManager({ rates, cities }: { rates: Rate[]; cities: BostaCity[] }) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const [editing, setEditing] = useState<Rate | null | undefined>(undefined);

  const [busyId, setBusyId] = useState<string | null>(null);

  const [error, setError] = useState("");

  const [, startTransition] = useTransition();

  const close = () => setEditing(undefined);

  const filtered = useMemo(
    () =>
      rates.filter((rate) => {
        const matches = [rate.nameAr, rate.nameEn, rate.code]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase());

        return matches && (filter === "all" || (filter === "active" ? rate.isActive : !rate.isActive));
      }),
    [rates, query, filter],
  );

  const activeCount = rates.filter((rate) => rate.isActive).length;

  const changeStatus = (rate: Rate) => {
    setError("");
    setBusyId(rate.id);

    startTransition(async () => {
      try {
        const result = await toggleShippingRate(rate.id, !rate.isActive);

        if (!result.success) {
          setError(result.error ?? "تعذر تحديث سعر المدينة");
        } else {
          router.refresh();
        }
      } catch {
        setError("تعذر الاتصال بالخادم");
      } finally {
        setBusyId(null);
      }
    });
  };

  return (
    <main dir="rtl" className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold sm:text-3xl">
            <Truck className="text-[#a66d36]" />
            أسعار الشحن حسب مدن بوسطة
          </h1>

          <p className="mt-2 text-sm text-neutral-500">تحكم في المدن المتاحة وتكلفة الشحن لكل مدينة.</p>
        </div>

        <button
          type="button"
          onClick={() => setEditing(null)}
          className="flex min-h-11 items-center gap-2 rounded-xl bg-[#a66d36] px-5 font-bold text-white"
        >
          <Plus size={18} />
          إضافة مدينة
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "إجمالي المدن",
            value: rates.length,
          },
          {
            title: "مدن متاحة",
            value: activeCount,
          },
          {
            title: "مدن موقوفة",
            value: rates.length - activeCount,
          },
        ].map((stat) => (
          <div key={stat.title} className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="text-xs text-neutral-500">{stat.title}</p>

            <p className="mt-2 text-2xl font-extrabold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400" />

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث باسم المدينة أو المعرّف..."
            className="h-12 w-full rounded-xl border border-neutral-200 bg-white pr-11 pl-4 outline-none focus:border-[#a66d36]"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="h-12 rounded-xl border border-neutral-200 bg-white px-4"
        >
          <option value="all">كل المدن</option>
          <option value="active">المتاحة</option>
          <option value="inactive">الموقوفة</option>
        </select>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-bold text-red-700">
          {error}
        </p>
      )}

      <div className="grid gap-3 lg:grid-cols-2">
        {filtered.map((rate) => (
          <article key={rate.id} className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="rounded-xl bg-[#f3e8d8] p-3 text-[#a66d36]">
                  <MapPin size={20} />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">{rate.nameAr}</h2>

                  <p className="break-all text-sm text-neutral-500">
                    {rate.nameEn} · {rate.code}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                  rate.isActive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                }`}
              >
                {rate.isActive ? "متاحة" : "موقوفة"}
              </span>
            </div>

            <div className="my-5 rounded-xl bg-[#faf9f7] p-4">
              <p className="text-xs text-neutral-500">سعر الشحن</p>

              <p className="mt-1 text-2xl font-extrabold text-[#a66d36]">{money(rate.price)}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setEditing(rate)}
                className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-neutral-200 px-4 text-sm font-bold"
              >
                <Pencil size={16} />
                تعديل السعر
              </button>

              <button
                type="button"
                disabled={busyId === rate.id}
                onClick={() => changeStatus(rate)}
                className="min-h-10 flex-1 rounded-xl bg-[#171411] px-4 text-sm font-bold text-white disabled:opacity-50"
              >
                {busyId === rate.id ? "جاري الحفظ..." : rate.isActive ? "إيقاف الشحن" : "تفعيل الشحن"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white p-10 text-center text-neutral-500">لا توجد مدن مطابقة.</div>
      )}

      {editing !== undefined && <RateForm key={editing?.id ?? "new"} rate={editing} cities={cities} close={close} />}
    </main>
  );
}
