type EmptyStateProps = {
  query: string;
  examples: string[];
  onSelectExample: (value: string) => void;
};

export function EmptyState({ query, examples, onSelectExample }: EmptyStateProps) {
  const message = query
    ? `No places found for "${query}" — try a broader search.`
    : "Search for a local business, neighborhood, or category.";

  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white/90 p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-2xl shadow-inner">
        🔎
      </div>
      <h3 className="mt-5 text-xl font-semibold text-slate-900">{query ? "No matches yet" : "Find local businesses"}</h3>
      <p className="mt-2 text-sm text-slate-600">{message}</p>

      {!query && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onSelectExample(example)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {example}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
