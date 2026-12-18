
import type { CartItem } from "@/lib/cart";

export type CartProduct = {
  slug: string;
  nameAr: string;
  nameEn: string;
  price: number;
  image: string;
};

export type BostaLocation = {
  cityId: string;
  cityName: string;
  districtId: string;
  districtName: string;
  zoneId: string | null;
};

export type ShippingRate = {
  code: string;
  nameAr: string;
  nameEn: string;
  price: number;
};

export type PublicPaymentSettings = {
  whatsapp: string;
  vodafoneCashNumber: string;
  instapayAddress: string;
  vodafoneCashEnabled: boolean;
  instapayEnabled: boolean;
  paymentInstructions: string;
};

export type CheckoutPaymentMethod =
  | "CASH_ON_DELIVERY"
  | "VODAFONE_CASH"
  | "INSTAPAY";

export type CheckoutForm = {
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
  paymentMethod: CheckoutPaymentMethod;
};

export type CreatedOrder = {
  orderNumber: string;
  total: number;
  whatsappUrl: string;
  paymentMethod: CheckoutPaymentMethod;
  paymentDestination: string | null;
  paymentInstructions: string;
};

export type CheckoutRow = CartItem & {
  product: CartProduct | undefined;
};

export type CheckoutApiResponse = {
  error?: string;
};

export type ProductsResponse = {
  products: CartProduct[];
};

export type ShippingResponse = {
  rates: ShippingRate[];
};

export type LocationsResponse = {
  locations?: BostaLocation[];
};

export const EMPTY_PAYMENT_SETTINGS: PublicPaymentSettings = {
  whatsapp: "",
  vodafoneCashNumber: "",
  instapayAddress: "",
  vodafoneCashEnabled: false,
  instapayEnabled: false,
  paymentInstructions: "",
};

export const INITIAL_CHECKOUT_FORM: CheckoutForm = {
  customerName: "",
  phone: "",
  alternatePhone: "",
  governorate: "",
  city: "",
  bostaCityId: "",
  bostaDistrictId: "",
  bostaZoneId: "",
  address: "",
  notes: "",
  paymentMethod: "CASH_ON_DELIVERY",
};

export const CHECKOUT_SESSION_KEY = "wasama-checkout-attempt";
