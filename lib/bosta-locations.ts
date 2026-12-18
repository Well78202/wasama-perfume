export type BostaDistrict = {
  cityId: string;
  cityName: string;
  cityCode: string | null;
  districtId: string;
  districtName: string;
  zoneId: string | null;
  zoneName: string | null;
  pickupAvailability: boolean;
  dropOffAvailability: boolean;
};

const COUNTRY_ID = "60e4482c7cb7d4bc4849c4d5";
const API_BASE = (process.env.BOSTA_API_BASE_URL || "https://app.bosta.co/api/v2").replace(/\/$/, "");

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as UnknownRecord)
    : null;
}

function firstString(record: UnknownRecord, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return "";
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

export function normalizeBostaDistricts(payload: unknown): BostaDistrict[] {
  const root = asRecord(payload);
  const data = root?.data ?? root?.result ?? payload;
  const output: BostaDistrict[] = [];
  const seen = new Set<string>();

  function add(city: UnknownRecord, district: UnknownRecord) {
    const cityId = firstString(city, ["cityId", "_id", "id"]);
    const cityName = firstString(city, ["cityName", "name", "city"]);
    const cityCode = firstString(city, ["cityCode", "code"]) || null;
    const districtId = firstString(district, ["districtId", "_id", "id"]);
    const districtName = firstString(district, ["districtName", "name", "district"]);
    const zoneId = firstString(district, ["zoneId", "zone_id"]) || null;
    const zoneName = firstString(district, ["zoneName", "zoneOtherName"]) || null;

    if (!cityId || !cityName || !districtId || !districtName) return;

    const key = `${cityId}:${districtId}`;
    if (seen.has(key)) return;
    seen.add(key);

    output.push({
      cityId,
      cityName,
      cityCode,
      districtId,
      districtName,
      zoneId,
      zoneName,
      pickupAvailability: asBoolean(district.pickupAvailability, true),
      dropOffAvailability: asBoolean(district.dropOffAvailability, true),
    });
  }

  function walk(value: unknown, parentCity?: UnknownRecord) {
    if (Array.isArray(value)) {
      for (const item of value) walk(item, parentCity);
      return;
    }

    const record = asRecord(value);
    if (!record) return;

    const looksLikeCity =
      Boolean(firstString(record, ["cityId", "cityName", "cityCode"])) ||
      (Boolean(firstString(record, ["_id", "id"])) && Boolean(firstString(record, ["name", "city"])));
    const city = looksLikeCity ? record : parentCity;
    const nested = record.districts ?? record.districtsList ?? record.areas;

    if (
      firstString(record, ["districtId"]) &&
      firstString(record, ["cityId"]) &&
      firstString(record, ["districtName"])
    ) {
      add(record, record);
    }

    if (nested && city) {
      const list = Array.isArray(nested) ? nested : [nested];
      for (const item of list) {
        const district = asRecord(item);
        if (district) add(city, district);
      }
    }

    if (parentCity && !nested) {
      const districtId = firstString(record, ["districtId", "_id", "id"]);
      const districtName = firstString(record, ["districtName", "name", "district"]);
      if (districtId && districtName) add(parentCity, record);
    }

    for (const [key, child] of Object.entries(record)) {
      if (["districts", "districtsList", "areas"].includes(key)) continue;
      if (Array.isArray(child) || asRecord(child)) walk(child, city ?? parentCity);
    }
  }

  walk(data);

  return output.sort(
    (a, b) =>
      a.cityName.localeCompare(b.cityName) ||
      a.districtName.localeCompare(b.districtName),
  );
}

export async function getBostaDistricts(): Promise<BostaDistrict[]> {
  const apiKey = process.env.BOSTA_API_KEY;
  if (!apiKey) throw new Error("BOSTA_API_KEY is not configured");

  const response = await fetch(
    `${API_BASE}/cities/getAllDistricts?countryId=${COUNTRY_ID}`,
    {
      headers: {
        Authorization: apiKey,
        "Content-Type": "application/json",
      },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(`Bosta locations request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  const districts = normalizeBostaDistricts(payload);
  if (!districts.length) {
    throw new Error("Bosta locations response could not be normalized");
  }

  return districts;
}
