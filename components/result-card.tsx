import Image from "next/image";

import { badgeClass, type PlaceResult } from "@/lib/place-utils";

type ResultCardProps = {
  place: PlaceResult;
  selected: boolean;
  onSelect: (id: string) => void;
};

const imageForCategory: Record<string, string> = {
  cafe: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  salon: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  pharmacy: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
  beauty: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  shop: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  restaurant: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
  amenity: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
};

export function ResultCard({ place, selected, onSelect }: ResultCardProps) {
  const imageSrc = imageForCategory[place.category.toLowerCase()] ?? imageForCategory.shop;

  return (
    <button
      type="button"
      onClick={() => onSelect(place.id)}
      className={[
        "w-full overflow-hidden rounded-[1.75rem] border bg-[#fffaf5] text-left shadow-[0_18px_40px_-30px_rgba(31,26,23,0.7)] transition-all duration-200",
        selected
          ? "border-[#c4633a] ring-2 ring-[#f1cab3]"
          : "border-[#ead9ce] hover:-translate-y-1 hover:border-[#d6b09c]",
      ].join(" ")}
    >
      <div className="relative h-44 overflow-hidden">
        <Image src={imageSrc} alt={place.primaryName} width={800} height={600} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,26,23,0.12),rgba(31,26,23,0.55))]" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${badgeClass(place.category)}`}>
            {place.category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-[#1f1a17]">{place.primaryName}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#8a563d]">{place.type}</p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#5d4c46]">{place.secondaryAddress}</p>

        <div className="mt-4 flex items-center justify-between text-xs text-[#6a5a53]">
          <span>{place.lat.toFixed(4)}, {place.lon.toFixed(4)}</span>
          <span>{place.importance ? place.importance.toFixed(2) : "-"} importance</span>
        </div>
      </div>
    </button>
  );
}
