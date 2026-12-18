
import type {
  CheckoutForm,
  CheckoutRow,
} from "./checkout.types";

const EGYPTIAN_MOBILE_REGEX = /^01[0125][0-9]{8}$/;

export function isValidEgyptianMobile(phone: string): boolean {
  return EGYPTIAN_MOBILE_REGEX.test(phone.trim());
}

export function isValidPhoneNumbers(form: CheckoutForm): boolean {
  const primaryPhoneValid = isValidEgyptianMobile(form.phone);

  const alternatePhoneValid =
    !form.alternatePhone.trim() ||
    isValidEgyptianMobile(form.alternatePhone);

  return primaryPhoneValid && alternatePhoneValid;
}

export function isValidDeliveryDetails(form: CheckoutForm): boolean {
  return (
    form.customerName.trim().length >= 3 &&
    Boolean(form.bostaCityId) &&
    Boolean(form.bostaDistrictId) &&
    form.address.trim().length >= 10
  );
}

export function isValidCart(rows: CheckoutRow[]): boolean {
  return (
    rows.length > 0 &&
    rows.every(
      (row) =>
        row.product !== undefined &&
        Number.isInteger(row.quantity) &&
        row.quantity >= 1 &&
        row.quantity <= 99,
    )
  );
}

export function isPaymentMethodAvailable(
  paymentMethod: CheckoutForm["paymentMethod"],
): boolean {
  return paymentMethod === "CASH_ON_DELIVERY";
}

export function getAvailablePaymentMethods(): CheckoutForm["paymentMethod"][] {
  return ["CASH_ON_DELIVERY"];
}
