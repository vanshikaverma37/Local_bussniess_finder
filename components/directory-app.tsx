"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { PlaceDetail } from "@/components/place-detail";
import { ResultsList } from "@/components/results-list";
import { SearchBar } from "@/components/search-bar";
import type { PlaceResult } from "@/lib/place-utils";

const exampleQueries = [
  "salons in Pune",
  "gyms in Austin",
  "cafes in Seattle",
  "pharmacies in Berlin",
];

type SearchStatus = "idle" | "loading" | "success" | "error";

export default function DirectoryApp() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [error, setError] = useState("");
  const lastRequestedRef = useRef("");

  const selectedPlace = results.find((place) => place.id === selectedId) ?? results[0] ?? null;

  const resetSearchState = useCallback(() => {
    setResults([]);
    setSelectedId(null);
    setStatus("idle");
    setError("");
    lastRequestedRef.current = "";
  }, []);

  const fetchPlaces = useCallback(
    async (searchTerm: string) => {
      const trimmedTerm = searchTerm.trim();
      if (!trimmedTerm) {
        resetSearchState();
        return;
      }

      if (trimmedTerm === lastRequestedRef.current) {
        return;
      }

      lastRequestedRef.current = trimmedTerm;
      setStatus("loading");
      setError("");

      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(trimmedTerm)}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          const responseBody = (await response.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(responseBody?.error ?? "We couldn’t load places for that search right now.");
        }

        const data = (await response.json()) as { results?: PlaceResult[] };
        const nextResults = Array.isArray(data.results) ? data.results : [];

        setResults(nextResults);
        setSelectedId(nextResults[0]?.id ?? null);
        setStatus("success");
        setError("");
      } catch (fetchError) {
        const title = fetchError instanceof Error ? fetchError.message : "Network error";
        setResults([]);
        setSelectedId(null);
        setStatus("error");
        setError(title);
      }
    },
    [resetSearchState],
  );

  useEffect(() => {
    if (!query.trim()) {
      return;
    }

    const timer = window.setTimeout(() => {
      void fetchPlaces(query);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [fetchPlaces, query]);

  const handleQueryChange = (value: string) => {
    setQuery(value);

    if (!value.trim()) {
      resetSearchState();
    }
  };

  const handleSubmit = () => {
    if (!query.trim()) {
      return;
    }

    void fetchPlaces(query);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),transparent_30%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-[2rem] border border-white/60 bg-white/75 p-5 shadow-sm backdrop-blur-sm sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">Local business finder</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Explore businesses in real time
              </h1>
            </div>

            <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
              Live OpenStreetMap data
            </div>
          </div>
        </header>

        <main className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-5">
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              onSubmit={handleSubmit}
              loading={status === "loading"}
              suggestions={exampleQueries}
              onSelectSuggestion={(value) => handleQueryChange(value)}
            />

            {status === "idle" && (
              <EmptyState
                query=""
                examples={exampleQueries}
                onSelectExample={(value) => handleQueryChange(value)}
              />
            )}

            {status === "loading" && <LoadingSkeleton />}

            {status === "error" && (
              <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 shadow-sm">
                <p className="font-semibold">Search failed</p>
                <p className="mt-1">{error}</p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-3 inline-flex rounded-full bg-rose-600 px-3 py-1.5 font-medium text-white transition hover:bg-rose-500"
                >
                  Retry
                </button>
              </div>
            )}

            {status === "success" && results.length === 0 && (
              <EmptyState
                query={query}
                examples={exampleQueries}
                onSelectExample={(value) => handleQueryChange(value)}
              />
            )}

            {status === "success" && results.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-600">
                    Showing <span className="font-semibold text-slate-900">{results.length}</span> matching places
                  </p>
                </div>
                <ResultsList
                  places={results}
                  selectedId={selectedId}
                  onSelect={(id) => setSelectedId(id)}
                />
              </div>
            )}
          </section>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <PlaceDetail place={selectedPlace} onClose={() => setSelectedId(null)} />
          </aside>
        </main>
      </div>
    </div>
  );
}
