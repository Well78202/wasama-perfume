
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { getBostaDistricts } from "@/lib/bosta-locations";
import ShippingManager from "./ShippingManager";

export const dynamic = "force-dynamic";

export default async function ShippingPage() {
  await requireAdmin();

  const [rates, bostaLocations] = await Promise.all([
    prisma.shippingRate.findMany({
      orderBy: [{ nameAr: "asc" }],
    }),
    getBostaDistricts(),
  ]);

  const citiesMap = new Map<string, { id: string; name: string }>();

  for (const location of bostaLocations) {
    if (!citiesMap.has(location.cityId)) {
      citiesMap.set(location.cityId, {
        id: location.cityId,
        name: location.cityName,
      });
    }
  }

  const cities = Array.from(citiesMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name, "ar")
  );

  return (
    <ShippingManager
      rates={rates.map((rate) => ({
        id: rate.id,
        code: rate.code,
        nameAr: rate.nameAr,
        nameEn: rate.nameEn,
        price: Number(rate.price),
        isActive: rate.isActive,
      }))}
      cities={cities}
    />
  );
}
