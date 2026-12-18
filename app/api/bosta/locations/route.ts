
import { NextResponse } from "next/server";
import { getBostaDistricts } from "@/lib/bosta-locations";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const districts = await getBostaDistricts();

    const cities = Array.from(
      new Map(
        districts.map((district) => [
          district.cityId,
          {
            id: district.cityId,
            name: district.cityName,
          },
        ]),
      ).values(),
    );

    return NextResponse.json(
      {
        success: true,
        cities,
        districts,
        locations: districts,
      },
      {
        headers: {
          "Cache-Control": "private, max-age=3600",
        },
      },
    );
  } catch (error) {
    console.error("Bosta locations error:", error);

    return NextResponse.json(
      {
        success: false,
        cities: [],
        districts: [],
        locations: [],
        error: "تعذر تحميل مناطق الشحن حاليًا",
      },
      { status: 503 },
    );
  }
}
