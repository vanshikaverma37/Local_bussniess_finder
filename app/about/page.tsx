import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">About</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">A cleaner way to discover nearby places</h1>
        <p className="mt-4 text-base text-slate-600">
          Local Business Finder helps you search for local businesses using live geocoding data from OpenStreetMap. The experience is tuned for quick discovery, quick decisions, and easy saving of places you might revisit.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Powered by</h2>
            <p className="mt-3 text-slate-700">OpenStreetMap Nominatim search and detail endpoints.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Rate limit</h2>
            <p className="mt-3 text-slate-700">We intentionally keep requests roughly to one per second and centralize them in the backend API route.</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-violet-100 bg-violet-50 p-5">
          <p className="text-sm text-violet-800">
            Nominatim data is provided under the OpenStreetMap data license, and usage is subject to the OSMF usage policy.
          </p>
          <Link href="https://operations.osmfoundation.org/policies/nominatim/" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-violet-700 hover:text-violet-600">
            Read the Nominatim usage policy →
          </Link>
        </div>
      </div>
    </div>
  );
}
