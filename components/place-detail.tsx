import { badgeClass, type PlaceResult } from "@/lib/place-utils";

type PlaceDetailProps = {
  place: PlaceResult | null;
  onClose: () => void;
};

export function PlaceDetail({ place, onClose }: PlaceDetailProps) {
  if (!place) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <div className="mb-4 text-4xl">📍</div>
        <h3 className="text-lg font-semibold text-slate-900">Select a place</h3>
        <p className="mt-2 max-w-xs text-sm text-slate-600">
          Choose a result to see its full address, coordinates, and directions.
        </p>
      </div>
    );
  }

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}`;
  const openStreetMapUrl = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=16/${place.lat}/${place.lon}`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Selected place</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">{place.primaryName}</h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Close
        </button>
      </div>

      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner">
        <MapPreview lat={place.lat} lon={place.lon} />
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${badgeClass(place.category)}`}>
          {place.category}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-700 ring-1 ring-slate-200">
          {place.type}
        </span>
      </div>

      <dl className="space-y-3 text-sm text-slate-600">
        <div className="rounded-2xl bg-slate-50 p-3">
          <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Address</dt>
          <dd className="mt-1 text-slate-700">{place.displayName}</dd>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Coordinates</dt>
            <dd className="mt-1 text-slate-700">{place.lat.toFixed(5)}, {place.lon.toFixed(5)}</dd>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Importance</dt>
            <dd className="mt-1 text-slate-700">{place.importance ? place.importance.toFixed(2) : "Not available"}</dd>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">OSM</dt>
            <dd className="mt-1 text-slate-700">{place.osmType ?? "Unknown"} #{place.osmId ?? "N/A"}</dd>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Region</dt>
            <dd className="mt-1 text-slate-700">{place.region || place.country || "Unknown region"}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          Get directions
        </a>
        <a
          href={openStreetMapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Open in OSM
        </a>
      </div>
    </div>
  );
}

function MapPreview({ lat, lon }: { lat: number; lon: number }) {
  const left = ((lon + 180) / 360) * 100;
  const top = (1 - (lat + 90) / 180) * 100;

  return (
    <div className="relative h-56 w-full bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_35%),linear-gradient(135deg,#e2e8f0_0%,#cbd5e1_100%)]">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(34,197,94,0.28),transparent_18%),radial-gradient(circle_at_68%_58%,rgba(59,130,246,0.18),transparent_25%)]" />
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${left}%`, top: `${top}%` }}
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-red-500 shadow-lg shadow-red-500/40 ring-4 ring-white">
          <span className="h-2 w-2 rounded-full bg-white" />
        </span>
      </div>
    </div>
  );
}
