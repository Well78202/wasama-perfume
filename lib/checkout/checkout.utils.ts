
import type { CartItem } from "@/lib/cart";

import type {
  BostaLocation,
  CartProduct,
  CheckoutForm,
  CheckoutRow,
  PublicPaymentSettings,
  ShippingRate,
} from "./checkout.types";

/**
 * Merge cart items with their product information.
 */
export function buildCheckoutRows(
  items: CartItem[],
  products: CartProduct[],
): CheckoutRow[] {
  const productsMap = new Map(
    products.map((product) => [product.slug, product]),
  );

  return items.map((item) => ({
    ...item,
    product: productsMap.get(item.slug),
  }));
}

/**
 * Calculate products subtotal.
 */
export function calculateSubtotal(rows: CheckoutRow[]): number {
  return rows.reduce(
    (total, row) =>
      total + (row.product?.price ?? 0) * row.quantity,
    0,
  );
}

/**
 * Find selected shipping rate.
 */
export function getSelectedShippingRate(
  rates: ShippingRate[],
  governorate: string,
): ShippingRate | undefined {
  return rates.find((rate) => rate.code === governorate);
}

/**
 * Calculate final order total.
 */
export function calculateOrderTotal(
  subtotal: number,
  shipping: number,
): number {
  return subtotal + shipping;
}

/**
 * Get unique Bosta cities.
 */
export function getBostaCities(locations: BostaLocation[]) {
  const cities = new Map<
    string,
    { cityId: string; cityName: string }
  >();

  for (const location of locations) {
    cities.set(location.cityId, {
      cityId: location.cityId,
      cityName: location.cityName,
    });
  }

  return Array.from(cities.values());
}

/**
 * Get districts belonging to a selected city.
 */
export function getBostaDistricts(
  locations: BostaLocation[],
  cityId: string,
): BostaLocation[] {
  return locations.filter(
    (location) => location.cityId === cityId,
  );
}

/**
 * Get selected Bosta district.
 */
export function getSelectedBostaDistrict(
  locations: BostaLocation[],
  districtId: string,
): BostaLocation | undefined {
  return locations.find(
    (location) => location.districtId === districtId,
  );
}

/**
 * Get payment destination based on selected method.
 */
export function getPaymentDestination(
  form: CheckoutForm,
  settings: PublicPaymentSettings,
): string {
  return form.paymentMethod === "VODAFONE_CASH"
    ? settings.vodafoneCashNumber
    : settings.instapayAddress;
}

/**
 * Determine the first available payment method.
 */
export function getInitialPaymentMethod(
  settings: PublicPaymentSettings,
): CheckoutForm["paymentMethod"] | null {
  if (
    settings.vodafoneCashEnabled &&
    settings.vodafoneCashNumber.trim()
  ) {
    return "VODAFONE_CASH";
  }

  if (
    settings.instapayEnabled &&
    settings.instapayAddress.trim()
  ) {
    return "INSTAPAY";
  }

  return null;
}
