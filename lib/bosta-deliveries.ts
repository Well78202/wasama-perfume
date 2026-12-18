const API_BASE = (process.env.BOSTA_API_BASE_URL || "https://app.bosta.co/api/v2").replace(/\/$/, "");

type UnknownRecord = Record<string, unknown>;

export type BostaDeliveryInput = {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  cityId: string;
  districtId: string;
  zoneId: string | null;
  address: string;
  notes: string | null;
  cod: number;
  itemCount: number;
  itemsDescription: string;
};

export type BostaDeliveryResult = {
  shipmentId: string;
  trackingNumber: string | null;
};

export class BostaDeliveryError extends Error {
  constructor(message: string, readonly uncertain: boolean) {
    super(message);
    this.name = "BostaDeliveryError";
  }
}

function asRecord(value: unknown): UnknownRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as UnknownRecord)
    : null;
}

function readString(record: UnknownRecord, ...keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export async function createBostaDelivery(input: BostaDeliveryInput): Promise<BostaDeliveryResult> {
  const apiKey = process.env.BOSTA_API_KEY;
  if (!apiKey) throw new BostaDeliveryError("BOSTA_API_KEY is not configured", false);

  const [firstName, ...lastNames] = input.customerName.trim().split(/\s+/);
  const payload: UnknownRecord = {
    type: 10,
    cod: input.cod,
    businessReference: input.orderNumber,
    specs: {
      packageType: "Parcel",
      size: process.env.BOSTA_DELIVERY_SIZE || "MEDIUM",
      packageDetails: {
        description: input.itemsDescription.slice(0, 250),
        itemsCount: input.itemCount,
      },
    },
    receiver: {
      firstName,
      lastName: lastNames.join(" ") || firstName,
      phone: input.phone,
    },
    dropOffAddress: {
      city: input.city,
      cityId: input.cityId,
      districtId: input.districtId,
      ...(input.zoneId ? { zoneId: input.zoneId } : {}),
      firstLine: input.address,
      isWorkAddress: false,
    },
    notes: input.notes || "",
    ...(process.env.BOSTA_BUSINESS_LOCATION_ID
      ? { businessLocationId: process.env.BOSTA_BUSINESS_LOCATION_ID }
      : {}),
  };

  let response: Response;
  try {
    response = await fetch(`${API_BASE}/deliveries?apiVersion=1`, {
      method: "POST",
      headers: {
        Authorization: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch {
    throw new BostaDeliveryError("Bosta request failed before a response was received", true);
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  const root = asRecord(body) ?? {};
  const data = asRecord(root.data) ?? asRecord(root.result) ?? root;
  const delivery = asRecord(data.delivery) ?? data;

  if (!response.ok || root.success === false) {
    const message = readString(root, "message", "error") || `Bosta rejected the shipment (${response.status})`;
    throw new BostaDeliveryError(message, response.status >= 500);
  }

  const shipmentId = readString(delivery, "_id", "deliveryId", "id");
  if (!shipmentId) {
    throw new BostaDeliveryError("Bosta response did not include a shipment ID", true);
  }

  return {
    shipmentId,
    trackingNumber: readString(delivery, "trackingNumber", "tracking_number"),
  };
}
