"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { useFavorites } from "@/components/favorites-provider";
import { badgeClass, type PlaceResult } from "@/lib/place-utils";

const categoryImageMap: Record<string, string> = {
  cafe: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  salon: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  beauty: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  pharmacy: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
  restaurant: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
  shop: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  amenity: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
};

export function PlaceDetailPage() {
  const params = useParams<{ osm_id: string }>();
  const searchParams = useSearchParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState("");

  const { osm_id } = params;
  const fallbackQuery = searchParams.get("from") ?? "";
  const backHref = fallbackQuery ? `/search?q=${encodeURIComponent(fallbackQuery)}` : "/search?q=salons+in+Pune";

  useEffect(() => {
    let isMounted = true;

    async function loadPlace() {
      try {
        setStatus("loading");
        setError("");

        const response = await fetch(`/api/lookup?osm_id=${encodeURIComponent(osm_id)}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error ?? "Place lookup failed.");
        }

        const payload = (await response.json()) as { place?: PlaceResult };
        if (!isMounted) return;

        setPlace(payload.place ?? null);
        setStatus(payload.place ? "success" : "error");
      } catch (requestError) {
        if (!isMounted) return;
        setStatus("error");
        setError(requestError instanceof Error ? requestError.message : "Could not load place.");
      }
    }

    void loadPlace();

    return () => {
      isMounted = false;
    };
  }, [osm_id]);

  const imageSrc = useMemo(() => {
    const normalizedCategory = (place?.type ?? place?.category ?? "shop").toLowerCase();
    return categoryImageMap[normalizedCategory] ?? categoryImageMap.shop;
  }, [place]);

  if (status === "loading") {
    return (
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="h-72 w-full animate-pulse rounded-[1.5rem] bg-slate-200" />
        <div className="mt-6 h-6 w-32 animate-pulse rounded-full bg-slate-200" />
        <div className="mt-3 h-10 w-2/3 animate-pulse rounded-md bg-slate-200" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-md bg-slate-200" />
      </div>
    );
  }

  if (status === "error" || !place) {
    return (
      <div className="rounded-[2rem] border border-rose-200 bg-rose-50 p-6 shadow-sm">
        <p className="text-lg font-semibold text-rose-700">Unable to load this place</p>
        <p className="mt-2 text-sm text-rose-700/80">{error || "The requested place could not be found."}</p>
        <Link href="/search?q=salons+in+Pune" className="mt-4 inline-flex rounded-full bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500">
          Back to searches
        </Link>
      </div>
    );
  }

  const favorite = isFavorite(place.id);

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="relative h-72 sm:h-80 lg:h-96">
          <Image src={imageSrc} alt={place.primaryName} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${badgeClass(place.category)}`}>
                {place.category}
              </span>
              <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[10px] font-medium backdrop-blur-sm">
                {place.type}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{place.primaryName}</h1>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link href={backHref} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              ← Back to results
            </Link>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(place)}
            className={[
              "rounded-full px-4 py-2 text-sm font-medium transition",
              favorite
                ? "bg-violet-600 text-white hover:bg-violet-500"
                : "border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100",
            ].join(" ")}
          >
            {favorite ? "★ Saved" : "☆ Save place"}
          </button>
        </div>

        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Address</dt>
            <dd className="mt-2 text-base text-slate-800">{place.displayName}</dd>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Coordinates</dt>
            <dd className="mt-2 text-base text-slate-800">{place.lat.toFixed(5)}, {place.lon.toFixed(5)}</dd>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Importance</dt>
            <dd className="mt-2 text-base text-slate-800">{place.importance ? place.importance.toFixed(2) : "N/A"}</dd>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Region</dt>
            <dd className="mt-2 text-base text-slate-800">{place.region || place.country || "Unknown"}</dd>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">OSM</dt>
            <dd className="mt-2 text-base text-slate-800">{place.osmType ?? "Unknown"} #{place.osmId ?? "N/A"}</dd>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Locality</dt>
            <dd className="mt-2 text-base text-slate-800">{place.locality || "Not available"}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-500"
          >
            Get directions
          </a>
          <a
            href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=16/${place.lat}/${place.lon}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Open in OSM
          </a>
        </div>
      </div>
    </div>
  );
}
