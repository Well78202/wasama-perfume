import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getBostaDistricts } from "@/lib/bosta-locations";
import { getBostaShippingFee } from "@/lib/bosta-pricing";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const query = new URL(request.url).searchParams;
    const cityId = query.get("cityId");
    const cod = Number(query.get("cod"));

    if (cityId) {
      if (!Number.isFinite(cod) || cod < 0) {
        return NextResponse.json({ error: "Invalid COD amount" }, { status: 400 });
      }
      const cities = await getBostaDistricts();
      const city = cities.find((location) => location.cityId === cityId);
      if (!city) return NextResponse.json({ error: "Invalid Bosta city" }, { status: 400 });

      const price = await getBostaShippingFee(city.cityName, cod);
      return NextResponse.json({ price }, { headers: { "Cache-Control": "no-store" } });
    }

    const rates = await prisma.shippingRate.findMany({
      where: {
        isActive: true,
      },
      select: {
        code: true,
        nameAr: true,
        nameEn: true,
        price: true,
      },
      orderBy: {
        nameAr: "asc",
      },
    });

    return NextResponse.json(
      {
        rates: rates.map((rate) => ({
          code: rate.code,
          nameAr: rate.nameAr,
          nameEn: rate.nameEn,
          price: Number(rate.price),
        })),
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error("Shipping rates error:", error);

    return NextResponse.json(
      {
        error: "Unable to load shipping rates",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  }
}
