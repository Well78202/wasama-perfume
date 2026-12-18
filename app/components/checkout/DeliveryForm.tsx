
"use client";

import { Truck } from "lucide-react";

type CheckoutFormValues = {
  customerName: string;
  phone: string;
  alternatePhone: string;
  governorate: string;
  city: string;
  bostaCityId: string;
  bostaDistrictId: string;
  bostaZoneId: string;
  address: string;
  notes: string;
};

type BostaLocation = {
  cityId: string;
  cityName: string;
  districtId: string;
  districtName: string;
  zoneId: string | null;
};

type DeliveryFormProps = {
  locale: "ar" | "en";
  form: CheckoutFormValues;
  bostaLocations: BostaLocation[];
  locationsError: boolean;
  error: string;
  update: <K extends keyof CheckoutFormValues>(
    key: K,
    value: CheckoutFormValues[K],
  ) => void;
};

const inputClass =
  "w-full min-h-12 rounded-xl border border-[#e7d9c8] bg-white px-4 py-3 text-sm text-[#171411] outline-none transition placeholder:text-neutral-400 focus:border-[#a66d36] focus:ring-2 focus:ring-[#a66d36]/15 disabled:opacity-60";

const labelClass = "mb-2 block text-sm font-semibold text-[#33291f]";

export default function DeliveryForm({
  locale,
  form,
  bostaLocations,
  locationsError,
  error,
  update,
}: DeliveryFormProps) {
  const ar = locale === "ar";

  // استخراج المدن من بيانات بوسطة بدون تكرار
  const bostaCities = Array.from(
    new Map(
      bostaLocations.map((location) => [
        location.cityId,
        {
          cityId: location.cityId,
          cityName: location.cityName,
        },
      ]),
    ).values(),
  );

  // استخراج المناطق التابعة للمدينة المختارة
  const bostaDistricts = bostaLocations.filter(
    (location) => location.cityId === form.bostaCityId,
  );

  function handleCityChange(value: string) {
    const selected = bostaCities.find((city) => city.cityId === value);
    update("bostaCityId", value);
    update("bostaDistrictId", "");
    update("bostaZoneId", "");
    update("city", "");
    update("governorate", selected?.cityName ?? "");
  }

  function handleDistrictChange(value: string) {
    const selected = bostaDistricts.find(
      (location) => location.districtId === value,
    );

    update("bostaDistrictId", value);
    update("bostaZoneId", selected?.zoneId ?? "");
    update("city", selected?.districtName ?? "");
  }

  return (
    <section
      className="rounded-2xl border border-[#e7d9c8] bg-white p-5 shadow-sm sm:p-7"
      aria-labelledby="delivery-heading"
    >
      <div className="mb-6 flex items-center gap-3">
        <Truck size={22} className="text-[#a66d36]" />

        <h2 id="delivery-heading" className="text-xl font-extrabold">
          {ar ? "بيانات التوصيل" : "Delivery information"}
        </h2>
      </div>

      <p className="mb-6 text-xs leading-6 text-neutral-500">
        {ar
          ? "الحقول المعلّمة بنجمة (*) مطلوبة. استخدم رقم موبايل متاح للتواصل مع شركة الشحن."
          : "Fields marked (*) are required. Use a phone number that the courier can reach."}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Customer name */}
        <div className="sm:col-span-2">
          <label htmlFor="customerName" className={labelClass}>
            {ar ? "الاسم بالكامل" : "Full name"} *
          </label>

          <input
            id="customerName"
            name="customerName"
            autoComplete="name"
            required
            minLength={3}
            maxLength={100}
            className={inputClass}
            value={form.customerName}
            onChange={(event) =>
              update("customerName", event.target.value)
            }
            placeholder={
              ar ? "الاسم الأول واسم العائلة" : "First and last name"
            }
          />
        </div>

        {/* Primary phone */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            {ar ? "رقم الموبايل" : "Mobile number"} *
          </label>

          <input
            id="phone"
            name="tel"
            autoComplete="tel-national"
            required
            type="tel"
            dir="ltr"
            inputMode="numeric"
            pattern="01[0125][0-9]{8}"
            maxLength={11}
            placeholder="01xxxxxxxxx"
            className={inputClass}
            value={form.phone}
            onChange={(event) =>
              update("phone", event.target.value)
            }
          />

          <p className="mt-1 text-xs text-neutral-500">
            {ar
              ? "11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015"
              : "11 digits starting with 010, 011, 012 or 015"}
          </p>
        </div>

        {/* Alternative phone */}
        <div>
          <label htmlFor="alternatePhone" className={labelClass}>
            {ar
              ? "رقم بديل (اختياري)"
              : "Alternative phone (optional)"}
          </label>

          <input
            id="alternatePhone"
            name="alternatePhone"
            type="tel"
            dir="ltr"
            inputMode="numeric"
            pattern="01[0125][0-9]{8}"
            maxLength={11}
            placeholder="01xxxxxxxxx"
            className={inputClass}
            value={form.alternatePhone}
            onChange={(event) =>
              update("alternatePhone", event.target.value)
            }
          />
        </div>

        {/* Bosta city */}
        <div>
          <label htmlFor="bostaCity" className={labelClass}>
            {ar ? "المحافظة" : "Governorate"} *
          </label>

          <select
            id="bostaCity"
            name="bostaCityId"
            required
            disabled={locationsError || bostaCities.length === 0}
            className={inputClass}
            value={form.bostaCityId}
            onChange={(event) =>
              handleCityChange(event.target.value)
            }
          >
            <option value="">
              {ar ? "اختر المحافظة" : "Select governorate"}
            </option>

            {bostaCities.map((city) => (
              <option key={city.cityId} value={city.cityId}>
                {city.cityName}
              </option>
            ))}
          </select>
        </div>

        {/* Bosta district */}
        <div>
          <label htmlFor="bostaDistrict" className={labelClass}>
            {ar ? "المنطقة / الحي" : "District / Area"} *
          </label>

          <select
            id="bostaDistrict"
            name="bostaDistrictId"
            required
            disabled={!form.bostaCityId || locationsError}
            className={inputClass}
            value={form.bostaDistrictId}
            onChange={(event) =>
              handleDistrictChange(event.target.value)
            }
          >
            <option value="">
              {ar ? "اختر المنطقة" : "Select district"}
            </option>

            {bostaDistricts.map((district) => (
              <option
                key={district.districtId}
                value={district.districtId}
              >
                {district.districtName}
              </option>
            ))}
          </select>
        </div>

        {/* Bosta locations error */}
        {locationsError && (
          <p
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 sm:col-span-2"
          >
            {ar
              ? "تعذر تحميل مناطق بوسطة. لا يمكن تسجيل طلب بعنوان غير مرتبط بمناطق الشحن. حاول تحديث الصفحة أو تواصل معنا."
              : "Bosta areas could not be loaded. Refresh the page or contact us before placing the order."}
          </p>
        )}

        {/* Full address */}
        <div className="sm:col-span-2">
          <label htmlFor="address" className={labelClass}>
            {ar ? "العنوان بالتفصيل" : "Full address"} *
          </label>

          <textarea
            id="address"
            name="street-address"
            autoComplete="street-address"
            required
            minLength={10}
            rows={3}
            maxLength={500}
            className={inputClass}
            placeholder={
              ar
                ? "الشارع، رقم العمارة، الدور، الشقة، علامة مميزة..."
                : "Street, building, floor, apartment, landmark..."
            }
            value={form.address}
            onChange={(event) =>
              update("address", event.target.value)
            }
          />
        </div>

        {/* Delivery notes */}
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>
            {ar
              ? "ملاحظات التوصيل (اختياري)"
              : "Delivery notes (optional)"}
          </label>

          <textarea
            id="notes"
            name="notes"
            rows={2}
            maxLength={1000}
            className={inputClass}
            value={form.notes}
            onChange={(event) =>
              update("notes", event.target.value)
            }
          />
        </div>

        {/* General error */}
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:col-span-2"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
