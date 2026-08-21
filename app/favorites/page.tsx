"use client";

import Link from "next/link";

import { useFavorites } from "@/components/favorites-provider";

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-dashed border-violet-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-50 text-2xl shadow-inner">★</div>
          <h1 className="mt-5 text-2xl font-semibold text-slate-900">No saved places yet</h1>
          <p className="mt-2 text-sm text-slate-600">Save a few favorites from the search results and revisit them here.</p>
          <Link href="/search?q=salons+in+Pune" className="mt-5 inline-flex rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500">
            Browse places
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">Saved</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Your favorites</h1>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {favorites.map((place) => (
          <div key={place.id} className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-slate-900">{place.primaryName}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{place.type}</p>
              </div>
              <button
                type="button"
                onClick={() => removeFavorite(place.id)}
                className="rounded-full border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
              >
                Remove
              </button>
            </div>

            <p className="text-sm text-slate-600">{place.secondaryAddress}</p>

            <div className="mt-4 flex items-center justify-between gap-3">
              <Link href={`/place/${place.id}`} className="inline-flex rounded-full bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-500">
                View details
              </Link>
              <span className="text-xs text-slate-500">{place.lat.toFixed(4)}, {place.lon.toFixed(4)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
