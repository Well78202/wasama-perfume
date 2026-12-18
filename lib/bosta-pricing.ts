const API_BASE = (process.env.BOSTA_API_BASE_URL || "https://app.bosta.co/api/v2").replace(/\/$/, "");

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as UnknownRecord)
    : null;
}

function findFee(value: unknown, depth = 0): number | null {
  if (depth > 5) return null;
  const record = asRecord(value);
  if (!record) return null;

  for (const key of ["deliveryFee", "shippingFee", "fee", "price", "total"] as const) {
    const candidate = record[key];
    if (typeof candidate === "number" && Number.isFinite(candidate) && candidate >= 0) return candidate;
    if (typeof candidate === "string" && candidate.trim() && Number.isFinite(Number(candidate)) && Number(candidate) >= 0) {
      return Number(candidate);
    }
  }

  for (const child of Object.values(record)) {
    if (Array.isArray(child)) {
      for (const item of child) {
        const fee = findFee(item, depth + 1);
        if (fee !== null) return fee;
      }
    } else {
      const fee = findFee(child, depth + 1);
      if (fee !== null) return fee;
    }
  }
  return null;
}

export async function getBostaShippingFee(dropOffCity: string, cod: number): Promise<number> {
  const apiKey = process.env.BOSTA_API_KEY;
  if (!apiKey) throw new Error("BOSTA_API_KEY is not configured");
  if (!Number.isFinite(cod) || cod < 0) throw new Error("Invalid COD amount");

  const query = new URLSearchParams({
    pickupCity: process.env.BOSTA_PICKUP_CITY || "Giza",
    dropOffCity,
    cod: String(cod),
    type: process.env.BOSTA_SHIPMENT_TYPE || "SEND",
    size: process.env.BOSTA_SHIPMENT_SIZE || "Normal",
  });

  const response = await fetch(`${API_BASE}/pricing/shipment/calculator?${query}`, {
    headers: { Authorization: apiKey, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Bosta price request failed (${response.status})`);

  const payload: unknown = await response.json();
  const fee = findFee(payload);
  if (fee === null) throw new Error("Bosta price response did not include a fee");
  return fee;
}
