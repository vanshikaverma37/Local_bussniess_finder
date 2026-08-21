"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { ResultsList } from "@/components/results-list";
import { SearchBar } from "@/components/search-bar";
import type { PlaceResult } from "@/lib/place-utils";

const exampleQueries = [
  "salons in Pune",
  "gyms in Austin",
  "cafes in Seattle",
  "pharmacies in Berlin",
];

export function SearchPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    initialQuery ? "loading" : "idle",
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialQuery.trim()) {
      return;
    }

    let isMounted = true;

    async function fetchResults() {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(initialQuery)}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error ?? "Could not load results.");
        }

        const payload = (await response.json()) as { results?: PlaceResult[] };
        const nextResults = Array.isArray(payload.results) ? payload.results : [];

        if (!isMounted) return;

        setResults(nextResults);
        setSelectedId(nextResults[0]?.id ?? null);
        setStatus(nextResults.length > 0 ? "success" : "success");
      } catch (requestError) {
        if (!isMounted) return;
        setResults([]);
        setSelectedId(null);
        setStatus("error");
        setError(requestError instanceof Error ? requestError.message : "Search failed.");
      }
    }

    void fetchResults();

    return () => {
      isMounted = false;
    };
  }, [initialQuery]);

  const handleSubmit = () => {
    const cleaned = query.trim();
    if (!cleaned) return;
    router.push(`/search?q=${encodeURIComponent(cleaned)}`);
  };

  const recommendedHref = useMemo(() => {
    return `/place/${selectedId ?? ""}`;
  }, [selectedId]);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-5">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSubmit}
          loading={status === "loading"}
          suggestions={exampleQueries}
          onSelectSuggestion={(value) => setQuery(value)}
        />
      </div>

      {status === "loading" && <LoadingSkeleton />}

      {status === "error" && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 shadow-sm">
          <p className="text-lg font-semibold text-rose-700">Search issue</p>
          <p className="mt-2 text-sm text-rose-700/80">{error}</p>
          <button
            type="button"
            onClick={handleSubmit}
            className="mt-4 rounded-full bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-500"
          >
            Retry
          </button>
        </div>
      )}

      {status === "success" && results.length === 0 && (
        <EmptyState
          query={initialQuery}
          examples={exampleQueries}
          onSelectExample={(value) => setQuery(value)}
        />
      )}

      {status === "success" && results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">
              Showing <span className="font-semibold text-slate-900">{results.length}</span> places
            </p>
            {selectedId && (
              <Link href={recommendedHref} className="text-sm font-semibold text-violet-700 hover:text-violet-600">
                Open selected
              </Link>
            )}
          </div>

          <ResultsList
            places={results}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id);
              router.push(`/place/${id}`);
            }}
          />
        </div>
      )}
    </div>
  );
}
