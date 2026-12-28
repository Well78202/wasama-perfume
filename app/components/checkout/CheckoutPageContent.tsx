"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";

import { getCart, clearCart, type CartItem } from "@/lib/cart";
import type { Locale } from "@/lib/translations";

import {
  INITIAL_CHECKOUT_FORM,
  EMPTY_PAYMENT_SETTINGS,
  CHECKOUT_SESSION_KEY,
  type CartProduct,
  type BostaLocation,
  type ShippingRate,
  type PublicPaymentSettings,
  type CheckoutForm,
  type CreatedOrder,
  type CheckoutRow,
} from "@/lib/checkout/checkout.types";

import {
  isValidCart,
  isValidDeliveryDetails,
  isValidPhoneNumbers,
  isPaymentMethodAvailable,
} from "@/lib/checkout/checkout.validation";

import CheckoutHeader from "./CheckoutHeader";
import CheckoutSteps from "./CheckoutSteps";
import CheckoutLoading from "./CheckoutLoading";
import DeliveryForm from "./DeliveryForm";
import PaymentMethod from "./PaymentMethod";
import PrivacyConsent from "./PrivacyConsent";
import OrderSummary from "./OrderSummary";
import OrderSuccess from "./OrderSuccess";
import { trackMetaEvent, trackMetaEventOnce } from "@/lib/meta-pixel";

const INITIAL_ERROR = "";

export default function CheckoutPageContent({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const prefix = ar ? "" : "/en";

  const [items, setItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<CartProduct[]>([]);

  const [rates, setRates] = useState<ShippingRate[]>([]);
  const [shippingQuoteLoading, setShippingQuoteLoading] = useState(false);
  const [bostaLocations, setBostaLocations] = useState<BostaLocation[]>([]);

  const [locationsError, setLocationsError] = useState(false);

  const [paymentSettings, setPaymentSettings] = useState<PublicPaymentSettings>(EMPTY_PAYMENT_SETTINGS);

  const [form, setForm] = useState<CheckoutForm>(INITIAL_CHECKOUT_FORM);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState(INITIAL_ERROR);

  const [createdOrder, setCreatedOrder] = useState<CreatedOrder | null>(null);

  const [accepted, setAccepted] = useState(false);
  const checkoutEventSent = useRef(false);

  // ----------------------------------------
  // Load checkout data
  // ----------------------------------------

  useEffect(() => {
    let cancelled = false;

    async function loadCheckout() {
      try {
        const cart = getCart();

        if (!cart.length) {
          if (!cancelled) {
            setItems([]);
            setLoading(false);
          }

          return;
        }

        const [productsResponse, shippingResponse, settingsResponse, locationsResponse] = await Promise.all([
          fetch("/api/cart/products", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              slugs: cart.map((item) => item.slug),
            }),
            cache: "no-store",
          }),

          fetch("/api/shipping", {
            cache: "no-store",
          }),

          fetch("/api/store-settings", {
            cache: "no-store",
          }),

          fetch("/api/bosta/locations", {
            cache: "no-store",
          }),
        ]);

        if (!productsResponse.ok || !shippingResponse.ok || !settingsResponse.ok) {
          throw new Error("checkout_load_failed");
        }

        const productData: {
          products: CartProduct[];
        } = await productsResponse.json();

        const shippingData: {
          rates: ShippingRate[];
        } = await shippingResponse.json();

        const settingsData: PublicPaymentSettings = await settingsResponse.json();

        const locationsData: {
          locations?: BostaLocation[];
        } = locationsResponse.ok ? await locationsResponse.json() : { locations: [] };

        if (cancelled) return;

        setItems(cart);
        setProducts(productData.products);
        setRates(shippingData.rates);
        setPaymentSettings(settingsData);

        const locations = locationsData.locations ?? [];

        setBostaLocations(locations);

        setLocationsError(!locationsResponse.ok || locations.length === 0);

        // Cash on Delivery is the only available method.
        setForm((previous) => ({
          ...previous,
          paymentMethod: "CASH_ON_DELIVERY",
        }));
      } catch {
        if (!cancelled) {
          setError(
            ar
              ? "تعذر تحميل بيانات المنتجات أو الشحن. حدّث الصفحة وحاول مرة أخرى."
              : "Could not load products or shipping. Refresh and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadCheckout();

    return () => {
      cancelled = true;
    };
  }, [ar]);

  // ----------------------------------------
  // Form updates
  // ----------------------------------------

  const update = useCallback(<K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError("");
  }, []);

  // ----------------------------------------
  // Derived checkout data
  // ----------------------------------------

  const rows = useMemo<CheckoutRow[]>(
    () =>
      items.map((item) => ({
        ...item,
        product: products.find((product) => product.slug === item.slug),
      })),
    [items, products],
  );

  const subtotal = useMemo(() => rows.reduce((sum, row) => sum + (row.product?.price ?? 0) * row.quantity, 0), [rows]);

  useEffect(() => {
    if (loading || checkoutEventSent.current || items.length === 0 || products.length === 0) return;

    checkoutEventSent.current = true;
    trackMetaEvent("InitiateCheckout", {
      content_type: "product",
      content_ids: rows.filter((row) => row.product).map((row) => row.slug),
      contents: rows
        .filter((row) => row.product)
        .map((row) => ({ id: row.slug, quantity: row.quantity })),
      num_items: rows.reduce((count, row) => count + row.quantity, 0),
      value: subtotal,
      currency: "EGP",
    });
  }, [items.length, loading, products.length, rows, subtotal]);

  // ----------------------------------------
  // Shipping based on Bosta city
  // ----------------------------------------

  const selectedRate = rates.find((rate) => rate.code === form.bostaCityId);

  const selectedDistrict = bostaLocations.find(
    (location) => location.cityId === form.bostaCityId && location.districtId === form.bostaDistrictId,
  );

  useEffect(() => {
    if (!selectedDistrict || locationsError) {
      setShippingQuoteLoading(false);
      return;
    }

    let cancelled = false;
    setShippingQuoteLoading(true);
    setRates((previous) => previous.filter((rate) => rate.code !== selectedDistrict.cityId));

    const query = new URLSearchParams({ cityId: selectedDistrict.cityId, cod: String(subtotal) });
    fetch(`/api/shipping?${query}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Bosta price request failed");
        return (await response.json()) as { price: number };
      })
      .then(({ price }) => {
        if (cancelled || !Number.isFinite(price) || price < 0) return;
        setRates((previous) => [...previous, {
          code: selectedDistrict.cityId,
          nameAr: selectedDistrict.cityName,
          nameEn: selectedDistrict.cityName,
          price,
        }]);
      })
      .catch(() => {
        if (!cancelled) setError(ar ? "تعذر جلب سعر الشحن من بوسطة. حاول مرة أخرى." : "Could not get a shipping price from Bosta. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setShippingQuoteLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedDistrict?.cityId, selectedDistrict?.cityName, subtotal, locationsError, ar]);

  const shipping = selectedRate && selectedRate.price >= 0 ? selectedRate.price : 0;

  const total = subtotal + shipping;

  // ----------------------------------------
  // Validation
  // ----------------------------------------

  const cartValid = isValidCart(rows);

  const paymentAvailable = isPaymentMethodAvailable(form.paymentMethod, paymentSettings);

  const phoneValid = isValidPhoneNumbers(form);

  const detailsValid = isValidDeliveryDetails(form);

  const bostaSelectionValid = Boolean(selectedDistrict) && Boolean(selectedRate) && !locationsError && !shippingQuoteLoading;

  const canSubmit =
    !submitting &&
    cartValid &&
    bostaSelectionValid &&
    phoneValid &&
    detailsValid &&
    accepted &&
    paymentAvailable &&
    Boolean(paymentSettings.whatsapp.trim());

  // ----------------------------------------
  // Create order
  // ----------------------------------------

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting || createdOrder) return;

    if (!cartValid) {
      setError(
        ar
          ? "السلة فارغة أو تحتوي على منتجات غير صالحة. راجع السلة وحاول مرة أخرى."
          : "Your cart is empty or contains invalid products. Please review your cart.",
      );

      return;
    }

    if (locationsError || !selectedDistrict || !form.bostaCityId || !form.bostaDistrictId) {
      setError(
        ar
          ? "راجع المنتجات واختر المدينة والمنطقة المتاحتين للشحن."
          : "Review your cart and select an available Bosta city and district.",
      );

      return;
    }

    if (!selectedRate || selectedRate.code !== selectedDistrict.cityId) {
      setError(ar ? "سعر الشحن غير متاح لهذه المدينة حاليًا." : "Shipping is currently unavailable for this city.");

      return;
    }

    if (!paymentAvailable || !paymentSettings.whatsapp.trim()) {
      setError(
        ar
          ? "تعذر إتمام الطلب حاليًا. تواصل مع خدمة العملاء."
          : "Checkout is currently unavailable. Please contact support.",
      );

      return;
    }

    if (!phoneValid || !detailsValid || !accepted) {
      setError(
        ar
          ? "راجع الاسم وأرقام الهاتف والعنوان، ووافق على شروط تسجيل الطلب."
          : "Check your name, phone numbers, address and order consent.",
      );

      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const payload = {
        ...form,

        // لم نعد نستخدم المحافظة في تحديد الشحن
        paymentMethod: form.paymentMethod,

        customerName: form.customerName.trim(),

        phone: form.phone.trim(),

        alternatePhone: form.alternatePhone.trim(),

        // بيانات المنطقة مأخوذة من بيانات بوسطة
        city: selectedDistrict.districtName,

        bostaCityId: selectedDistrict.cityId,

        bostaDistrictId: selectedDistrict.districtId,

        bostaZoneId: selectedDistrict.zoneId ?? "",

        address: form.address.trim(),

        notes: form.notes.trim(),

        items: items.map((item) => ({
          slug: item.slug,
          quantity: item.quantity,
        })),
      };

      // ------------------------------------
      // Prevent duplicate checkout attempts
      // ------------------------------------

      const fingerprint = JSON.stringify(payload);

      let attempt: {
        key: string;
        fingerprint: string;
      } | null = null;

      try {
        const saved = sessionStorage.getItem(CHECKOUT_SESSION_KEY);

        if (saved) {
          attempt = JSON.parse(saved);
        }
      } catch {
        // Session storage is optional.
      }

      if (!attempt || attempt.fingerprint !== fingerprint || !/^[0-9a-f-]{36}$/i.test(attempt.key)) {
        attempt = {
          key: crypto.randomUUID(),
          fingerprint,
        };

        try {
          sessionStorage.setItem(CHECKOUT_SESSION_KEY, JSON.stringify(attempt));
        } catch {
          // Session storage is optional.
        }
      }

      // ------------------------------------
      // Send order
      // ------------------------------------

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...payload,
          checkoutKey: attempt.key,
        }),
      });

      const result: Partial<CreatedOrder> & {
        error?: string;
      } = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "order_failed");
      }

      if (!result.orderNumber || typeof result.total !== "number" || !result.whatsappUrl || !result.paymentMethod) {
        throw new Error("invalid_order_response");
      }

      const order: CreatedOrder = {
        orderNumber: result.orderNumber,
        total: result.total,
        whatsappUrl: result.whatsappUrl,
        paymentMethod: result.paymentMethod,
        paymentDestination: result.paymentDestination ?? null,
        paymentInstructions: result.paymentInstructions ?? "",
      };

      trackMetaEventOnce(
        `wasama-meta-purchase:${order.orderNumber}`,
        "Purchase",
        {
          value: order.total,
          currency: "EGP",
          order_id: order.orderNumber,
        },
        `wasama-purchase-${order.orderNumber}`,
      );

      setCreatedOrder(order);

      try {
        sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
      } catch {
        // Ignore storage errors.
      }

      clearCart();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch {
      setError(
        ar
          ? "تعذر تأكيد نتيجة تسجيل الطلب. قبل المحاولة مرة ثانية، راجع رسائلك أو تواصل معنا لتجنب تكرار الطلب."
          : "We could not confirm whether your order was created. Please contact us before retrying to avoid duplicate orders.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  // ----------------------------------------
  // Loading state
  // ----------------------------------------

  if (loading) {
    return <CheckoutLoading locale={locale} />;
  }

  // ----------------------------------------
  // Successful order
  // ----------------------------------------

  if (createdOrder) {
    return <OrderSuccess locale={locale} order={createdOrder} />;
  }

  // ----------------------------------------
  // Empty cart
  // ----------------------------------------

  if (items.length === 0 && !error) {
    return (
      <main className="min-h-[60vh] bg-[#fffaf3] px-5 py-24 text-center">
        <h1 className="text-2xl font-bold">{ar ? "سلة التسوق فارغة" : "Your cart is empty"}</h1>

        <Link
          href={`${prefix}/products`}
          className="mt-6 inline-block rounded-xl bg-[#171411] px-7 py-3 font-semibold text-white"
        >
          {ar ? "تصفح العطور" : "Shop perfumes"}
        </Link>
      </main>
    );
  }

  // ----------------------------------------
  // Checkout page
  // ----------------------------------------

  return (
    <main className="min-h-[75vh] bg-[#fffaf3] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <CheckoutHeader locale={locale} />

        <CheckoutSteps locale={locale} />

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-7">
            <DeliveryForm
              locale={locale}
              form={form}
              bostaLocations={bostaLocations}
              locationsError={locationsError}
              error={error}
              update={update}
            />

            <PaymentMethod
              locale={locale}
              paymentMethod={form.paymentMethod}
            settings={paymentSettings}
              onMethodChange={(method) => {
                update("paymentMethod", method);
              }}
            />

            <PrivacyConsent locale={locale} accepted={accepted} onAcceptedChange={setAccepted} />
          </div>

          <OrderSummary
            locale={locale}
            rows={rows}
            subtotal={subtotal}
            shipping={shipping}
            total={total}
            hasShippingRate={Boolean(selectedRate)}
            cartValid={cartValid}
            accepted={accepted}
            submitting={submitting}
            canSubmit={canSubmit}
          />
        </form>
      </div>
    </main>
  );
}
