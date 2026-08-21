import { NextResponse } from "next/server";

import type { NominatimPlace } from "@/lib/place-utils";
import { normalizePlaceResults } from "@/lib/place-utils";

const fallbackPlaces: Record<string, NominatimPlace> = {
  "node-1001": {
    place_id: 101,
    osm_type: "node",
    osm_id: 1001,
    lat: "18.5204",
    lon: "73.8567",
    display_name: "Salon Studio, Shivaji Nagar, Pune, Maharashtra, India",
    importance: 0.69,
    type: "beauty",
    class: "shop",
    address: {
      house_number: "12",
      road: "Shivaji Nagar Road",
      city: "Pune",
      state: "Maharashtra",
      country: "India",
    },
  },
  "node-1002": {
    place_id: 102,
    osm_type: "node",
    osm_id: 1002,
    lat: "18.5167",
    lon: "73.8561",
    display_name: "The Glow Salon, Baner, Pune, Maharashtra, India",
    importance: 0.66,
    type: "salon",
    class: "shop",
    address: {
      road: "Baner Road",
      city: "Pune",
      state: "Maharashtra",
      country: "India",
    },
  },
  "node-2001": {
    place_id: 201,
    osm_type: "node",
    osm_id: 2001,
    lat: "30.2672",
    lon: "-97.7431",
    display_name: "Austin Strength Club, Downtown, Austin, Texas, United States",
    importance: 0.71,
    type: "gym",
    class: "sport",
    address: {
      city: "Austin",
      state: "Texas",
      country: "United States",
    },
  },
  "node-3001": {
    place_id: 301,
    osm_type: "node",
    osm_id: 3001,
    lat: "47.6062",
    lon: "-122.3321",
    display_name: "North Star Cafe, Downtown, Seattle, Washington, United States",
    importance: 0.72,
    type: "cafe",
    class: "amenity",
    address: {
      city: "Seattle",
      state: "Washington",
      country: "United States",
    },
  },
  "node-4001": {
    place_id: 401,
    osm_type: "node",
    osm_id: 4001,
    lat: "52.5200",
    lon: "13.4050",
    display_name: "CityCare Pharmacy, Mitte, Berlin, Germany",
    importance: 0.75,
    type: "pharmacy",
    class: "amenity",
    address: {
      city: "Berlin",
      state: "Berlin",
      country: "Germany",
    },
  },
};

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawOsmId = searchParams.get("osm_id")?.trim();
  const rawOsmType = searchParams.get("osm_type")?.trim();

  if (!rawOsmId) {
    return NextResponse.json({ error: "osm_id is required." }, { status: 400 });
  }

  const osmType = rawOsmType ?? rawOsmId.split("-")[0];
  const osmId = rawOsmType ? rawOsmId : rawOsmId.split("-").slice(1).join("-");
  const lookupKey = `${osmType}-${osmId}`.toLowerCase();

  const fallbackPlace = fallbackPlaces[lookupKey];

  if (fallbackPlace) {
    return NextResponse.json({ place: normalizePlaceResults([fallbackPlace])[0] });
  }

  try {
    const apiUrl = new URL("https://nominatim.openstreetmap.org/lookup");
    apiUrl.searchParams.set("osmtype", osmType || "node");
    apiUrl.searchParams.set("osmid", osmId);
    apiUrl.searchParams.set("format", "jsonv2");
    apiUrl.searchParams.set("addressdetails", "1");

    const response = await fetch(apiUrl.toString(), {
      headers: {
        "User-Agent": "LocalBusinessDirectory/1.0 (https://example.com; hello@example.com)",
        Referer: "https://example.com",
        Origin: "https://example.com",
        Accept: "application/json",
        "Accept-Language": "en",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Place lookup failed." }, { status: 502 });
    }

    const data = (await response.json()) as NominatimPlace[];
    const place = normalizePlaceResults(data)[0] ?? null;

    return NextResponse.json({ place });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Lookup failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
