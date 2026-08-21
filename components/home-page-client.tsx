"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SearchBar } from "@/components/search-bar";

const exampleQueries = [
  "salons in Pune",
  "gyms in Austin",
  "cafes in Seattle",
  "pharmacies in Berlin",
];

const categoryCards = [
  { name: "Cafe", query: "cafes in Seattle", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { name: "Salon", query: "salons in Pune", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80" },
  { name: "Gym", query: "gyms in Austin", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80" },
  { name: "Pharmacy", query: "pharmacies in Berlin", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80" },
];

export function HomePageClient() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    const cleaned = query.trim();
    if (!cleaned) return;
    setLoading(true);
    router.push(`/search?q=${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[#ead9ce] bg-[#fffaf5] p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:p-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(196,99,58,0.12),transparent_28%),linear-gradient(135deg,rgba(251,246,238,0.85),rgba(243,231,219,0.75))]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c4633a]">Curated local finds</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[0.96] text-[#1f1a17] sm:text-5xl lg:text-6xl">
              Discover the places that fit your neighborhood rhythm.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#5d4c46] sm:text-lg">
              Search live OpenStreetMap listings for salons, gyms, cafés, and everyday essentials—without the generic map clutter.
            </p>

            <div className="mt-6 space-y-3">
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={handleSubmit}
                loading={loading}
                suggestions={exampleQueries}
                onSelectSuggestion={(value) => {
                  setQuery(value);
                  router.push(`/search?q=${encodeURIComponent(value)}`);
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {exampleQueries.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setQuery(example);
                    router.push(`/search?q=${encodeURIComponent(example)}`);
                  }}
                  className="rounded-full border border-[#e3c7b3] bg-[#f8efe8] px-3 py-1.5 text-sm font-medium text-[#8a563d] transition hover:border-[#c4633a] hover:bg-[#f7decf]"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ead9ce] bg-[#f5ece2] p-4 shadow-[0_24px_56px_-36px_rgba(31,26,23,0.8)]">
            <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] bg-[#ecd9c9]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),transparent_40%)]" />
              <Image
                src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"
                alt="City street scene"
                width={1000}
                height={800}
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,26,23,0.1),rgba(31,26,23,0.5))]" />

              <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/40 bg-[rgba(255,250,245,0.72)] p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a563d]">Live data</div>
                    <div className="mt-2 text-3xl font-semibold text-[#1f1a17]">4.9/5</div>
                  </div>
                  <div className="rounded-full bg-[#c4633a] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    OSM powered
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#4d413d]">Fresh local listings, map-ready details, and directions in one flow.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4633a]">Popular categories</p>
            <h2 className="mt-2 text-3xl text-[#1f1a17]">Browse by mood and need</h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categoryCards.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => router.push(`/search?q=${encodeURIComponent(category.query)}`)}
              className="group overflow-hidden rounded-[1.75rem] border border-[#ead9ce] bg-[#fffaf5] shadow-[0_18px_36px_-28px_rgba(31,26,23,0.6)] text-left transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgba(196,99,58,0.5)]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image src={category.image} alt={category.name} width={900} height={700} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,26,23,0.12),rgba(31,26,23,0.5))]" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-flex rounded-full bg-[rgba(255,250,245,0.8)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a64d2b] backdrop-blur-sm">
                    {category.name}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4633a]">Featured searches</p>
            <h2 className="mt-2 text-3xl text-[#1f1a17]">Popular spots right now</h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Cafes in Seattle", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80", query: "cafes in Seattle" },
            { title: "Gyms in Austin", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80", query: "gyms in Austin" },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => router.push(`/search?q=${encodeURIComponent(item.query)}`)}
              className="group relative overflow-hidden rounded-[1.75rem] border border-[#ead9ce] text-left shadow-[0_20px_42px_-30px_rgba(31,26,23,0.7)]"
            >
              <Image src={item.image} alt={item.title} width={1200} height={800} className="h-60 w-full object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,26,23,0.12),rgba(31,26,23,0.72))]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-flex rounded-full bg-[rgba(255,250,245,0.8)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a64d2b] backdrop-blur-sm">
                  Featured
                </span>
                <h3 className="mt-3 text-3xl text-white">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="mt-14 border-t border-[#ead9ce] pt-8 text-sm text-[#5d4c46]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 Local Business Finder</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="font-medium text-[#a64d2b] hover:text-[#8b492f]">About</Link>
            <Link href="/favorites" className="font-medium text-[#a64d2b] hover:text-[#8b492f]">Favorites</Link>
            <Link href="https://operations.osmfoundation.org/policies/nominatim/" target="_blank" rel="noreferrer" className="font-medium text-[#a64d2b] hover:text-[#8b492f]">OSM policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
