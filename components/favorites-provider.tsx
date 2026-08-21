"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { PlaceResult } from "@/lib/place-utils";

const FAVORITES_KEY = "local-business-favorites-v1";

type FavoritesContextValue = {
  favorites: PlaceResult[];
  isFavorite: (placeId: string) => boolean;
  toggleFavorite: (place: PlaceResult) => void;
  removeFavorite: (placeId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<PlaceResult[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const stored = window.localStorage.getItem(FAVORITES_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored) as PlaceResult[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  }, [favorites]);

  const toggleFavorite = (place: PlaceResult) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === place.id);
      return exists ? current.filter((item) => item.id !== place.id) : [place, ...current];
    });
  };

  const removeFavorite = (placeId: string) => {
    setFavorites((current) => current.filter((item) => item.id !== placeId));
  };

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: (placeId: string) => favorites.some((item) => item.id === placeId),
      toggleFavorite,
      removeFavorite,
    }),
    [favorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
}
