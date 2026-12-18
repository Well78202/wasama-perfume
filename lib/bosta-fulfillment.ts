const API_BASE = (
  process.env.BOSTA_FULFILLMENT_API_BASE_URL ||
  "https://api-fulfillment.bosta.co/api/v1"
).replace(/\/$/, "");

type BostaProductInput = {
  id: string;
  sku: string | null;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  price: number | { toNumber(): number };
  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  isActive: boolean;
  bostaProductId: string | null;
  images: { url: string }[];
};

type BostaApiResult = {
  data?: {
    id?: string;
    _id?: string;
  };
  message?: string;
};

export class BostaFulfillmentError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "BostaFulfillmentError";
  }
}

export function isBostaFulfillmentSyncEnabled() {
  return process.env.BOSTA_FULFILLMENT_SYNC_ENABLED === "true";
}

function getApiKey() {
  const apiKey = process.env.BOSTA_FULFILLMENT_API_KEY?.trim();
  if (!apiKey) {
    throw new BostaFulfillmentError(
      "BOSTA_FULFILLMENT_API_KEY is not configured",
    );
  }
  return apiKey;
}

async function request(
  path: string,
  method: "POST" | "PUT",
  body: Record<string, unknown>,
): Promise<{ status: number; result: BostaApiResult }> {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Authorization: getApiKey(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const result = (await response.json().catch(() => ({}))) as BostaApiResult;
  if (!response.ok) {
    throw new BostaFulfillmentError(
      result.message || `Bosta Fulfillment API request failed (${response.status})`,
      response.status,
    );
  }

  return { status: response.status, result };
}

function getProductFields(product: BostaProductInput) {
  if (!product.sku?.trim()) throw new BostaFulfillmentError("Product SKU is required");

  const measurements = [product.weight, product.length, product.width, product.height];
  if (measurements.some((value) => !value || value < 1)) {
    throw new BostaFulfillmentError(
      "Enter the product weight and all dimensions in the product form before syncing",
    );
  }

  const description = [product.descriptionEn, product.descriptionAr]
    .map((value) => value?.trim())
    .filter(Boolean)
    .join("\n\n");

  return {
    name: product.nameEn || product.nameAr,
    description: description || product.nameEn || product.nameAr,
    price:
      typeof product.price === "number"
        ? product.price
        : product.price.toNumber(),
    images: product.images.map((image) => ({ url: image.url })),
    weight: product.weight,
    dimensions: {
      length: product.length,
      width: product.width,
      height: product.height,
    },
    isActive: product.isActive,
  };
}

export async function syncBostaProduct(product: BostaProductInput) {
  if (!isBostaFulfillmentSyncEnabled()) {
    throw new BostaFulfillmentError("Bosta Fulfillment sync is disabled");
  }

  const skuCode = product.sku?.trim();
  if (!skuCode) throw new BostaFulfillmentError("Product SKU is required");

  const fields = getProductFields(product);
  let response: { result: BostaApiResult };

  try {
    response = await request(
      `/inventory/products/${encodeURIComponent(skuCode)}`,
      "PUT",
      fields,
    );
  } catch (error) {
    if (!(error instanceof BostaFulfillmentError) || error.status !== 404) {
      throw error;
    }

    response = await request("/inventory/products", "POST", {
      ...fields,
      skuCode,
    });
  }

  return response.result.data?.id || response.result.data?._id || product.bostaProductId;
}

export async function deactivateBostaProduct(skuCode: string) {
  if (!isBostaFulfillmentSyncEnabled()) {
    throw new BostaFulfillmentError("Bosta Fulfillment sync is disabled");
  }
  await request(
    `/inventory/products/${encodeURIComponent(skuCode)}`,
    "PUT",
    { isActive: false },
  );
}
