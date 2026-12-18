
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { z } from "zod";

export type ShippingActionState = {
  success: boolean;
  error?: string;
};

const schema = z.object({
  // Bosta city ID
  // يقبل الأرقام أو النصوص التي تحتوي على حروف وأرقام وشرطات
  code: z
    .string()
    .trim()
    .min(1, "معرّف مدينة بوسطة مطلوب")
    .max(100, "معرّف المدينة طويل جدًا")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "معرّف المدينة غير صحيح"
    ),

  nameAr: z.string().trim().min(2).max(100),

  nameEn: z.string().trim().min(2).max(100),

  price: z.coerce.number().finite().min(0).max(999999),

  isActive: z.boolean(),
});

function parseForm(formData: FormData) {
  return schema.safeParse({
    code: String(formData.get("code") ?? "").trim(),

    nameAr: formData.get("nameAr"),

    nameEn: formData.get("nameEn"),

    price: formData.get("price"),

    isActive: formData.get("isActive") === "true",
  });
}

export async function saveShippingRate(
  _prev: ShippingActionState,
  formData: FormData
): Promise<ShippingActionState> {
  await requireAdmin();

  const parsed = parseForm(formData);

  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ??
        "بيانات غير صحيحة",
    };
  }

  const id = String(formData.get("id") ?? "").trim();

  try {
    if (id) {
      const exists = await prisma.shippingRate.findUnique({
        where: { id },
        select: { id: true },
      });

      if (!exists) {
        return {
          success: false,
          error: "مدينة الشحن غير موجودة",
        };
      }

      await prisma.shippingRate.update({
        where: { id },
        data: parsed.data,
      });
    } else {
      await prisma.shippingRate.create({
        data: parsed.data,
      });
    }

    revalidatePath("/admin/shipping");
    revalidatePath("/checkout");

    return { success: true };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        error: "يوجد سعر شحن مسجل لهذه المدينة بالفعل",
      };
    }

    console.error("Save shipping rate error:", error);

    return {
      success: false,
      error: "تعذر حفظ سعر المدينة. حاول مرة أخرى.",
    };
  }
}

export async function toggleShippingRate(
  id: string,
  isActive: boolean
): Promise<ShippingActionState> {
  await requireAdmin();

  if (!id || typeof isActive !== "boolean") {
    return {
      success: false,
      error: "طلب غير صحيح",
    };
  }

  try {
    await prisma.shippingRate.update({
      where: { id },
      data: { isActive },
    });

    revalidatePath("/admin/shipping");
    revalidatePath("/checkout");

    return { success: true };
  } catch (error) {
    console.error("Toggle shipping rate error:", error);

    return {
      success: false,
      error: "تعذر تغيير حالة سعر المدينة",
    };
  }
}
