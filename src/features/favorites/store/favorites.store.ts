import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: number[];
  watchlist: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  addToWatchlist: (id: number) => void;
  removeFromWatchlist: (id: number) => void;
  toggleWatchlist: (id: number) => void;
  isInWatchlist: (id: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      watchlist: [],
      addFavorite: (id) =>
        set((state) => ({ favorites: [...state.favorites, id] })),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav !== id),
        })),
      toggleFavorite: (id) => {
        const { favorites } = get();
        if (favorites.includes(id)) {
          set({ favorites: favorites.filter((fav) => fav !== id) });
        } else {
          set({ favorites: [...favorites, id] });
        }
      },
      isFavorite: (id) => get().favorites.includes(id),
      addToWatchlist: (id) =>
        set((state) => ({ watchlist: [...state.watchlist, id] })),
      removeFromWatchlist: (id) =>
        set((state) => ({
          watchlist: state.watchlist.filter((item) => item !== id),
        })),
      toggleWatchlist: (id) => {
        const { watchlist } = get();
        if (watchlist.includes(id)) {
          set({ watchlist: watchlist.filter((item) => item !== id) });
        } else {
          set({ watchlist: [...watchlist, id] });
        }
      },
      isInWatchlist: (id) => get().watchlist.includes(id),
    }),
    { name: "movie-favorites" },
  ),
);
