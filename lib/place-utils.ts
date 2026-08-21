export type NominatimPlace = {
  place_id?: number;
  osm_type?: string;
  osm_id?: number;
  lat?: string;
  lon?: string;
  display_name?: string;
  importance?: number;
  type?: string;
  class?: string;
  address?: Record<string, string>;
  boundingbox?: [string, string, string, string];
};

export type PlaceResult = {
  id: string;
  displayName: string;
  primaryName: string;
  secondaryAddress: string;
  category: string;
  type: string;
  lat: number;
  lon: number;
  importance: number;
  osmType?: string;
  osmId?: number;
  locality?: string;
  region?: string;
  country?: string;
  raw: NominatimPlace;
};

const THEME_COLORS: Record<string, string> = {
  cafe: "bg-amber-100 text-amber-700 ring-amber-200",
  cafe_amenity: "bg-amber-100 text-amber-700 ring-amber-200",
  gym: "bg-violet-100 text-violet-700 ring-violet-200",
  pharmacy: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  salon: "bg-pink-100 text-pink-700 ring-pink-200",
  beauty: "bg-pink-100 text-pink-700 ring-pink-200",
  shop: "bg-sky-100 text-sky-700 ring-sky-200",
  restaurant: "bg-orange-100 text-orange-700 ring-orange-200",
  amenity: "bg-cyan-100 text-cyan-700 ring-cyan-200",
  default: "bg-slate-100 text-slate-700 ring-slate-200",
};

export function normalizePlaceResults(rawResults: NominatimPlace[]): PlaceResult[] {
  const seen = new Map<string, PlaceResult>();

  const normalized = rawResults
    .map((place) => toPlaceResult(place))
    .filter((place): place is PlaceResult => Boolean(place));

  for (const place of normalized) {
    const key = `${place.primaryName.toLowerCase()}-${place.lat.toFixed(5)}-${place.lon.toFixed(5)}`;
    if (!seen.has(key)) {
      seen.set(key, place);
    }
  }

  return [...seen.values()].sort((a, b) => (b.importance || 0) - (a.importance || 0));
}

export function toPlaceResult(place: NominatimPlace): PlaceResult | null {
  if (!place || !place.display_name || place.lat === undefined || place.lon === undefined) {
    return null;
  }

  const lat = Number(place.lat);
  const lon = Number(place.lon);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return null;
  }

  const parsed = parseDisplayName(place.display_name);
  const category = normalizeCategory(place.type ?? place.class ?? "place");
  const locality = place.address?.city ?? place.address?.town ?? place.address?.village ?? place.address?.suburb ?? "";
  const region = place.address?.state ?? place.address?.state_district ?? place.address?.county ?? "";
  const country = place.address?.country ?? "";

  const primaryName = parsed.primaryName || "Unnamed place";
  const secondaryAddress = [locality, region, country].filter(Boolean).join(" · ") || "Address unavailable";

  return {
    id: `${place.osm_type ?? "place"}-${place.osm_id ?? place.place_id ?? place.display_name}`,
    displayName: place.display_name,
    primaryName,
    secondaryAddress,
    category,
    type: place.type ?? place.class ?? "place",
    lat,
    lon,
    importance: place.importance ?? 0,
    osmType: place.osm_type,
    osmId: place.osm_id ?? place.place_id,
    locality,
    region,
    country,
    raw: place,
  };
}

export function parseDisplayName(displayName: string) {
  const parts = displayName
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  const primaryName = parts[0] ?? "Location";
  const secondaryParts = parts.slice(1);

  return {
    primaryName,
    secondaryParts,
    locality: secondaryParts[0] ?? "",
    region: secondaryParts[1] ?? "",
    country: secondaryParts[secondaryParts.length - 1] ?? "",
  };
}

export function normalizeCategory(value: string) {
  const base = value.toLowerCase().trim();
  const map: Record<string, string> = {
    cafe: "Cafe",
    gym: "Gym",
    salon: "Salon",
    beauty: "Beauty",
    pharmacy: "Pharmacy",
    restaurant: "Restaurant",
    shop: "Shop",
    amenity: "Amenity",
  };

  return map[base] ?? humanize(value);
}

export function humanize(value: string) {
  return value
    .split(/[_\-\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function badgeClass(category: string) {
  const key = category.toLowerCase();

  if (THEME_COLORS[key]) {
    return THEME_COLORS[key];
  }

  for (const [token, matchClass] of Object.entries(THEME_COLORS)) {
    if (token !== "default" && key.includes(token)) {
      return matchClass;
    }
  }

  return THEME_COLORS.default;
}
