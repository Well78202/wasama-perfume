
import { NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getBostaDistricts } from "@/lib/bosta-locations";
import { getBostaShippingFee } from "@/lib/bosta-pricing";
import {
  getStoreSettings,
  isPaymentMethodAvailable,
} from "@/lib/store-settings";

export const runtime = "nodejs";

// ============================================
// VALIDATION
// ============================================

const phone = z.string().regex(/^01[0125]\d{8}$/);

const itemSchema = z
  .object({
    slug: z.string().trim().min(1).max(150),
    quantity: z.number().int().min(1).max(99),
  })
  .strict();

const bodySchema = z
  .object({
    checkoutKey: z.string().uuid(),
    metaMarketingConsent: z.boolean().optional().default(false),

    customerName: z.string().trim().min(3).max(100),

    phone,

    alternatePhone: z.union([phone, z.literal("")]).optional(),

    // حقول قديمة اختيارية للتوافق مع صفحة Checkout الحالية.
    // لا يتم استخدامها في تحديد الشحن.
    governorate: z.string().max(100).optional(),
    city: z.string().max(100).optional(),

    // بيانات بوسطة
    bostaCityId: z.string().trim().min(1).max(100),
    bostaDistrictId: z.string().trim().min(1).max(100),
    bostaZoneId: z.string().trim().max(100).optional().default(""),

    address: z.string().trim().min(10).max(500),

    notes: z.string().trim().max(1000).optional(),

    paymentMethod: z.enum(["CASH_ON_DELIVERY", "VODAFONE_CASH", "INSTAPAY"]),

    items: z.array(itemSchema).min(1).max(99),
  })
  .strict()
  .refine(
    (data) =>
      new Set(data.items.map((item) => item.slug)).size ===
      data.items.length,
    {
      message: "Duplicate products",
      path: ["items"],
    },
  );

type Body = z.infer<typeof bodySchema>;

// ============================================
// PRISMA ORDER TYPES
// ============================================

const orderInclude = {
  items: true,
} satisfies Prisma.OrderInclude;

type StoredOrder = Prisma.OrderGetPayload<{
  include: typeof orderInclude;
}>;

// ============================================
// RESPONSE HELPERS
// ============================================

function fail(message: string, status = 400) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

// ============================================
// CHECKOUT PAYLOAD HASH
// ============================================

function hashPayload(data: Body) {
  const canonical = {
    customerName: data.customerName,
    phone: data.phone,
    alternatePhone: data.alternatePhone || "",

    // المحافظة لم تعد جزءًا من بيانات الطلب المعتمدة.
    bostaCityId: data.bostaCityId,
    bostaDistrictId: data.bostaDistrictId,
    bostaZoneId: data.bostaZoneId || "",

    address: data.address,
    notes: data.notes || "",

    paymentMethod: data.paymentMethod,

    items: [...data.items].sort((a, b) =>
      a.slug.localeCompare(b.slug),
    ),
  };

  return createHash("sha256")
    .update(JSON.stringify(canonical))
    .digest("hex");
}

// ============================================
// ORDER RESPONSE + WHATSAPP
// ============================================

function orderResponse(
  order: StoredOrder,
  settings: Awaited<ReturnType<typeof getStoreSettings>>,
) {
  const whatsapp = settings.whatsapp.replace(/\D/g, "");
  const paymentDestination =
    order.paymentMethod === "VODAFONE_CASH"
      ? settings.vodafoneCashNumber
      : order.paymentMethod === "INSTAPAY"
        ? settings.instapayAddress
        : null;
  const paymentName =
    order.paymentMethod === "VODAFONE_CASH"
      ? "Vodafone Cash"
      : order.paymentMethod === "INSTAPAY"
        ? "InstaPay"
        : "Cash on delivery";

  const message = [
    `طلب جديد - ${settings.storeNameAr}`,
    `رقم الطلب: ${order.orderNumber}`,
    "",
    `الاسم: ${order.customerName}`,
    `الهاتف: ${order.phone}`,

    ...(order.alternatePhone
      ? [`هاتف بديل: ${order.alternatePhone}`]
      : []),

    `المدينة: ${order.governorate}`,
    `المنطقة: ${order.city}`,
    `العنوان: ${order.address}`,

    ...(order.notes ? [`ملاحظات: ${order.notes}`] : []),

    "",
    "المنتجات:",

    ...order.items.map(
      (item) =>
        `- ${item.productName} × ${item.quantity} = ${item.total.toFixed(2)} ج.م`,
    ),

    "",
    `إجمالي المنتجات: ${order.subtotal.toFixed(2)} ج.م`,
    `الشحن: ${order.shippingFee.toFixed(2)} ج.م`,
    `الإجمالي شامل الشحن: ${order.total.toFixed(2)} ج.م`,

    `Payment method: ${paymentName}`,
    ...(paymentDestination ? [`Transfer destination: ${paymentDestination}`] : []),
    ...(paymentDestination ? [`Amount to transfer: ${order.total.toFixed(2)} EGP`] : []),
    ...(paymentDestination && settings.paymentInstructions
      ? [`Payment instructions: ${settings.paymentInstructions}`]
      : []),

    "",
    "يرجى تأكيد الطلب والعنوان قبل تجهيز الشحنة.",
  ].join("\n");

  return NextResponse.json(
    {
      success: true,
      orderNumber: order.orderNumber,
      total: Number(order.total),
      whatsappUrl: `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      paymentMethod: order.paymentMethod,
      paymentDestination,
      paymentInstructions: paymentDestination ? settings.paymentInstructions : "",
    },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

// ============================================
// RATE LIMIT
// ============================================

async function checkRateLimit(request: Request) {
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim() ||
    "unknown";

  const secret = process.env.CHECKOUT_RATE_LIMIT_SECRET;

  if (!secret) {
    throw new Error("CHECKOUT_RATE_LIMIT_SECRET is missing");
  }

  const bucket = Math.floor(Date.now() / 3_600_000);

  const key = createHash("sha256")
    .update(`${secret}:${ip}:${bucket}`)
    .digest("hex");

  const counter = await prisma.checkoutRateLimit.upsert({
    where: { key },

    create: {
      key,
      count: 1,
    },

    update: {
      count: {
        increment: 1,
      },
    },

    select: {
      count: true,
    },
  });

  return counter.count <= 10;
}

// ============================================
// CREATE ORDER
// ============================================

export async function POST(request: Request) {
  try {
    // ========================================
    // REQUEST SIZE PROTECTION
    // ========================================

    const length = Number(
      request.headers.get("content-length") || 0,
    );

    if (length > 20_000) {
      return fail("Request too large", 413);
    }

    // ========================================
    // PARSE JSON
    // ========================================

    let raw: unknown;

    try {
      raw = await request.json();
    } catch {
      return fail("Invalid JSON");
    }

    const parsed = bodySchema.safeParse(raw);

    if (!parsed.success) {
      return fail("Please enter valid customer and cart details");
    }

    const data = parsed.data;

    const payloadHash = hashPayload(data);

    // ========================================
    // IDEMPOTENCY
    // ========================================

    const existing = await prisma.order.findUnique({
      where: {
        checkoutKey: data.checkoutKey,
      },

      include: orderInclude,
    });

    if (existing) {
      if (existing.checkoutPayloadHash !== payloadHash) {
        return fail(
          "Checkout key already used for a different order",
          409,
        );
      }

      const settings = await getStoreSettings();

      if (!settings.whatsapp.replace(/\D/g, "")) {
        return fail(
          "Order confirmation service is unavailable.",
          503,
        );
      }

      return orderResponse(existing, settings);
    }

    // ========================================
    // RATE LIMIT
    // ========================================

    if (!(await checkRateLimit(request))) {
      return fail(
        "Too many requests. Try again later.",
        429,
      );
    }

    // ========================================
    // BOSTA VALIDATION
    // ========================================

    const bostaLocations = await getBostaDistricts();

    const selectedBostaDistrict = bostaLocations.find(
      (location) =>
        location.cityId === data.bostaCityId &&
        location.districtId === data.bostaDistrictId,
    );

    if (!selectedBostaDistrict) {
      return fail("Invalid Bosta delivery area");
    }

    // التحقق من أن Zone ID يطابق بيانات بوسطة
    const expectedZoneId = selectedBostaDistrict.zoneId || "";
    const receivedZoneId = data.bostaZoneId || "";

    if (receivedZoneId !== expectedZoneId) {
      return fail("Invalid Bosta delivery zone");
    }

    // ========================================
    // STORE SETTINGS
    // ========================================

    const settings = await getStoreSettings();

    if (!settings.whatsapp.replace(/\D/g, "")) {
      return fail(
        "Order confirmation service is unavailable.",
        503,
      );
    }

    if (!isPaymentMethodAvailable(settings, data.paymentMethod)) {
      return fail("Selected payment method is unavailable", 400);
    }

    // ========================================
    // PRODUCTS - NO STOCK SYSTEM
    // ========================================

    const products = await prisma.product.findMany({
      where: {
        slug: {
          in: data.items.map((item) => item.slug),
        },

        isActive: true,
      },

      select: {
        id: true,
        slug: true,
        nameAr: true,
        price: true,
      },
    });

    if (products.length !== data.items.length) {
      return fail("Some products are unavailable");
    }

    const productMap = new Map(
      products.map((product) => [
        product.slug,
        product,
      ]),
    );

    const orderItems: Prisma.OrderItemCreateWithoutOrderInput[] = [];

    for (const item of data.items) {
      const product = productMap.get(item.slug);

      if (!product) {
        return fail("Some products are unavailable");
      }

      orderItems.push({
        productId: product.id,
        productSlug: product.slug,
        productName: product.nameAr,
        quantity: item.quantity,
        unitPrice: product.price,
        total: product.price.mul(item.quantity),
      });
    }

    // ========================================
    // CALCULATE TOTAL
    // ========================================

    const subtotal = orderItems.reduce(
      (sum, item) =>
        sum.add(item.total as Prisma.Decimal),
      new Prisma.Decimal(0),
    );

    let shippingFee: number;
    try {
      shippingFee = await getBostaShippingFee(selectedBostaDistrict.cityName, subtotal.toNumber());
    } catch (error) {
      console.error("Bosta shipping price failed:", error instanceof Error ? error.message : "Unknown error");
      return fail("Unable to calculate Bosta shipping fee. Please try again.", 503);
    }

    const total = subtotal.add(new Prisma.Decimal(shippingFee));

    // ========================================
    // SAVE ORDER
    // ========================================

    const order = await prisma.order.create({
      data: {
        checkoutKey: data.checkoutKey,
        checkoutPayloadHash: payloadHash,

        metaMarketingConsent: data.metaMarketingConsent,
        metaClientUserAgent: data.metaMarketingConsent
          ? request.headers.get("user-agent")?.slice(0, 512) ?? null
          : null,

        orderNumber: `WS-${randomUUID()
          .replace(/-/g, "")
          .slice(0, 12)
          .toUpperCase()}`,

        customerName: data.customerName,
        phone: data.phone,
        alternatePhone: data.alternatePhone || null,

        // توافق مؤقت مع Prisma schema القديمة:
        // نخزن اسم مدينة بوسطة في حقل governorate القديم.
        governorate: selectedBostaDistrict.cityName,

        // اسم المنطقة / الحي المختار من بوسطة.
        city: selectedBostaDistrict.districtName,

        bostaCityId: selectedBostaDistrict.cityId,
        bostaDistrictId: selectedBostaDistrict.districtId,
        bostaZoneId: selectedBostaDistrict.zoneId,

        address: data.address,
        notes: data.notes || null,

        paymentMethod: data.paymentMethod,
        paymentStatus: "PENDING",
        status: "PENDING_CONFIRMATION",

        subtotal,
        shippingFee: new Prisma.Decimal(shippingFee),
        total,

        items: {
          create: orderItems,
        },
      },

      include: orderInclude,
    });

    return orderResponse(order, settings);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return fail(
        "Order already submitted. Please retry to retrieve the result.",
        409,
      );
    }

    console.error("Order creation failed:", {
      code:
        error instanceof Prisma.PrismaClientKnownRequestError
          ? error.code
          : "UNKNOWN",

      message:
        error instanceof Error
          ? error.message
          : "Unknown error",
    });

    return fail("Unable to create order", 500);
  }
}
