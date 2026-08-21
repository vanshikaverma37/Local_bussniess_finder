import { motion } from "framer-motion";

import { ResultCard } from "@/components/result-card";
import type { PlaceResult } from "@/lib/place-utils";

type ResultsListProps = {
  places: PlaceResult[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function ResultsList({ places, selectedId, onSelect }: ResultsListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {places.map((place) => (
        <motion.div
          key={place.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <ResultCard
            place={place}
            selected={selectedId === place.id}
            onSelect={onSelect}
          />
        </motion.div>
      ))}
    </div>
  );
}
