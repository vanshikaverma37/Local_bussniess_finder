import { SearchPageClient } from "@/components/search-page-client";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }> | { q?: string };
}) {
  const params = await Promise.resolve(searchParams);
  const q = typeof params.q === "string" ? params.q : "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SearchPageClient key={q || "empty"} />
    </div>
  );
}
