type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  suggestions: string[];
  onSelectSuggestion: (value: string) => void;
};

export function SearchBar({
  value,
  onChange,
  onSubmit,
  loading,
  suggestions,
  onSelectSuggestion,
}: SearchBarProps) {
  return (
    <div className="rounded-[1.75rem] border border-[#ead9ce] bg-[#fffaf5] p-3 shadow-[0_16px_40px_-28px_rgba(31,26,23,0.7)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search salons, gyms, cafes…"
            className="w-full rounded-[1.2rem] border border-[#ead9ce] bg-[#f8efe8] px-4 py-3 text-base text-[#1f1a17] outline-none transition focus:border-[#c4633a] focus:bg-white focus:ring-4 focus:ring-[#f0d5c3]"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSubmit();
              }
            }}
            aria-label="Search local businesses"
          />
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          className="inline-flex items-center justify-center rounded-[1.2rem] bg-[#c4633a] px-5 py-3 font-medium text-white transition hover:bg-[#a64d2b] disabled:cursor-not-allowed disabled:bg-[#d8b5a0]"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onSelectSuggestion(suggestion)}
              className="rounded-full border border-[#e3c7b3] bg-[#f7e7df] px-3 py-1.5 text-sm font-medium text-[#8a563d] transition hover:border-[#c4633a] hover:bg-[#f3d5c5]"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
