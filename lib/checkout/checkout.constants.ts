
export const CHECKOUT_STYLES = {
  input:
    "w-full min-h-12 rounded-xl border border-[#e7d9c8] bg-white px-4 py-3 text-sm text-[#171411] outline-none transition placeholder:text-neutral-400 focus:border-[#a66d36] focus:ring-2 focus:ring-[#a66d36]/15 disabled:opacity-60",

  label:
    "mb-2 block text-sm font-semibold text-[#33291f]",

  card:
    "rounded-2xl border border-[#e7d9c8] bg-white p-5 shadow-sm sm:p-7",

  button:
    "flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#171411] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#a66d36] disabled:cursor-not-allowed disabled:opacity-40",
} as const;

export const CHECKOUT_VALIDATION_LIMITS = {
  customerNameMin: 3,
  customerNameMax: 100,
  addressMin: 10,
  addressMax: 500,
  notesMax: 1000,
  phoneLength: 11,
  minQuantity: 1,
  maxQuantity: 99,
} as const;

export const EGYPTIAN_MOBILE_PATTERN = /^01[0125][0-9]{8}$/;

export const CHECKOUT_ERROR_MESSAGES = {
  ar: {
    load: "تعذر تحميل بيانات المنتجات أو الشحن. حدّث الصفحة وحاول مرة أخرى.",
    cart: "راجع المنتجات واختر محافظة متاح لها شحن.",
    payment: "لا توجد طريقة دفع متاحة حاليًا. تواصل مع خدمة العملاء.",
    validation: "راجع الاسم وأرقام الهاتف والعنوان، ووافق على شروط تسجيل الطلب.",
    order:
      "تعذر تأكيد نتيجة تسجيل الطلب. قبل المحاولة مرة ثانية، راجع رسائلك أو تواصل معنا لتجنب تكرار الطلب.",
  },

  en: {
    load: "Could not load products or shipping. Refresh and try again.",
    cart: "Review your cart and select a supported governorate.",
    payment: "Payment is currently unavailable. Please contact support.",
    validation:
      "Check your name, phone numbers, address and order consent.",
    order:
      "We could not confirm whether your order was created. Please contact us before retrying to avoid duplicate orders.",
  },
} as const;
