
import type {
  BostaLocation,
  CartProduct,
  CheckoutForm,
  CreatedOrder,
  ShippingRate,
  PublicPaymentSettings,
  ProductsResponse,
  ShippingResponse,
  LocationsResponse,
} from "./checkout.types";

import type { CartItem } from "@/lib/cart";

type CheckoutData = {
  products: CartProduct[];
  rates: ShippingRate[];
  paymentSettings: PublicPaymentSettings;
  locations: BostaLocation[];
  locationsError: boolean;
};

type CreateOrderPayload = Omit<
  CheckoutForm,
  "city"
> & {
  city: string;
  items: {
    slug: string;
    quantity: number;
  }[];
  checkoutKey: string;
};

type ApiErrorResponse = {
  error?: string;
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${url}`);
  }

  return response.json() as Promise<T>;
}

/**
 * Load checkout data.
 */
export async function loadCheckoutData(
  cart: CartItem[],
): Promise<CheckoutData> {
  const [
    productsResponse,
    shippingResponse,
    settingsResponse,
    locationsResponse,
  ] = await Promise.all([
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

  if (
    !productsResponse.ok ||
    !shippingResponse.ok ||
    !settingsResponse.ok
  ) {
    throw new Error("checkout_data_load_failed");
  }

  const [
    productData,
    shippingData,
    settingsData,
    locationsData,
  ] = await Promise.all([
    productsResponse.json() as Promise<ProductsResponse>,
    shippingResponse.json() as Promise<ShippingResponse>,
    settingsResponse.json() as Promise<PublicPaymentSettings>,
    locationsResponse.ok
      ? (locationsResponse.json() as Promise<LocationsResponse>)
      : Promise.resolve({ locations: [] }),
  ]);

  const locations = locationsData.locations ?? [];

  return {
    products: productData.products,
    rates: shippingData.rates,
    paymentSettings: settingsData,
    locations,
    locationsError:
      !locationsResponse.ok || locations.length === 0,
  };
}

/**
 * Create checkout idempotency key.
 */
function getCheckoutAttempt(
  fingerprint: string,
): string {
  const storageKey = "wasama-checkout-attempt";

  try {
    const saved = sessionStorage.getItem(storageKey);

    if (saved) {
      const attempt = JSON.parse(saved) as {
        key?: string;
        fingerprint?: string;
      };

      if (
        attempt.fingerprint === fingerprint &&
        attempt.key &&
        /^[0-9a-f-]{36}$/i.test(attempt.key)
      ) {
        return attempt.key;
      }
    }
  } catch {
    // Session storage may be unavailable.
  }

  const key = crypto.randomUUID();

  try {
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({
        key,
        fingerprint,
      }),
    );
  } catch {
    // Continue without session storage.
  }

  return key;
}

/**
 * Submit a new order.
 */
export async function createCheckoutOrder(
  form: CheckoutForm,
  cartItems: CartItem[],
  locations: BostaLocation[],
): Promise<CreatedOrder> {
  const selectedDistrict = locations.find(
    (location) =>
      location.districtId === form.bostaDistrictId,
  );

  if (!selectedDistrict) {
    throw new Error("invalid_bosta_district");
  }

  const payload = {
    ...form,
    customerName: form.customerName.trim(),
    phone: form.phone.trim(),
    alternatePhone: form.alternatePhone.trim(),
    city: selectedDistrict.districtName,
    bostaCityId: selectedDistrict.cityId,
    bostaDistrictId: selectedDistrict.districtId,
    bostaZoneId: selectedDistrict.zoneId ?? "",
    address: form.address.trim(),
    notes: form.notes.trim(),
    items: cartItems.map((item) => ({
      slug: item.slug,
      quantity: item.quantity,
    })),
  };

  const fingerprint = JSON.stringify(payload);
  const checkoutKey = getCheckoutAttempt(fingerprint);

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      checkoutKey,
    }),
  });

  const result = await response.json() as
    ApiErrorResponse & Partial<CreatedOrder>;

  if (!response.ok) {
    throw new Error(result.error || "order_failed");
  }

  if (
    !result.orderNumber ||
    typeof result.total !== "number" ||
    !result.whatsappUrl ||
    !result.paymentMethod
  ) {
    throw new Error("invalid_order_response");
  }

  try {
    sessionStorage.removeItem(
      "wasama-checkout-attempt",
    );
  } catch {
    // Ignore storage errors.
  }

  return {
    orderNumber: result.orderNumber,
    total: result.total,
    whatsappUrl: result.whatsappUrl,
    paymentMethod: result.paymentMethod,
    paymentDestination: result.paymentDestination ?? null,
    paymentInstructions: result.paymentInstructions ?? "",
  };
}
