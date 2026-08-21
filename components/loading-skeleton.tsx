export function LoadingSkeleton() {
  return (
    <div className="space-y-4" aria-live="polite" aria-busy="true">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm animate-pulse"
        >
          <div className="mb-3 h-4 w-24 rounded-full bg-slate-200" />
          <div className="mb-2 h-6 w-2/3 rounded-md bg-slate-200" />
          <div className="h-4 w-5/6 rounded-md bg-slate-200" />
          <div className="mt-4 flex gap-3">
            <div className="h-8 w-20 rounded-full bg-slate-200" />
            <div className="h-8 w-28 rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
