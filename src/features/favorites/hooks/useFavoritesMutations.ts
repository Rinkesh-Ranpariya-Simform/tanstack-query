import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFavoritesStore } from "../store/favorites.store";

// Simulated API calls (in a real app, these would hit your backend)
async function addFavoriteApi(movieId: number): Promise<{ movieId: number }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  // Simulate random failure (10% chance) for demo purposes
  if (Math.random() < 0.1) throw new Error("Failed to add favorite");
  return { movieId };
}

async function removeFavoriteApi(
  movieId: number,
): Promise<{ movieId: number }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (Math.random() < 0.1) throw new Error("Failed to remove favorite");
  return { movieId };
}

async function addToWatchlistApi(
  movieId: number,
): Promise<{ movieId: number }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (Math.random() < 0.1) throw new Error("Failed to add to watchlist");
  return { movieId };
}

async function removeFromWatchlistApi(
  movieId: number,
): Promise<{ movieId: number }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (Math.random() < 0.1) throw new Error("Failed to remove from watchlist");
  return { movieId };
}

/**
 * useMutation with optimistic updates for toggling favorites.
 *
 * Demonstrates:
 * - useMutation()
 * - onMutate: optimistic update via Zustand before API resolves
 * - onError: rollback by toggling back
 * - onSettled: invalidate related queries
 * - getQueryData / setQueryData usage
 */
export function useToggleFavorite() {
  const queryClient = useQueryClient();
  const { isFavorite, toggleFavorite } = useFavoritesStore();

  return useMutation({
    mutationFn: (movieId: number) => {
      const wasFavorite = isFavorite(movieId);
      return wasFavorite ? removeFavoriteApi(movieId) : addFavoriteApi(movieId);
    },

    // Optimistic update: toggle immediately before API call
    onMutate: async (movieId: number) => {
      const wasFavorite = isFavorite(movieId);

      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["favorites"] });

      // Optimistically update the store
      toggleFavorite(movieId);

      // Return context for potential rollback
      return { wasFavorite, movieId };
    },

    // Rollback on error
    onError: (_error, _movieId, context) => {
      if (context) {
        // Revert the optimistic update
        toggleFavorite(context.movieId);
      }
    },

    // Always refetch after error or success to ensure consistency
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}

/**
 * useMutation with optimistic updates for toggling watchlist.
 *
 * Same pattern as useToggleFavorite — demonstrates reusability of mutation patterns.
 */
export function useToggleWatchlist() {
  const queryClient = useQueryClient();
  const { isInWatchlist, toggleWatchlist } = useFavoritesStore();

  return useMutation({
    mutationFn: (movieId: number) => {
      const wasInWatchlist = isInWatchlist(movieId);
      return wasInWatchlist
        ? removeFromWatchlistApi(movieId)
        : addToWatchlistApi(movieId);
    },

    onMutate: async (movieId: number) => {
      const wasInWatchlist = isInWatchlist(movieId);
      await queryClient.cancelQueries({ queryKey: ["watchlist"] });
      toggleWatchlist(movieId);
      return { wasInWatchlist, movieId };
    },

    onError: (_error, _movieId, context) => {
      if (context) {
        toggleWatchlist(context.movieId);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlist"] });
    },
  });
}
