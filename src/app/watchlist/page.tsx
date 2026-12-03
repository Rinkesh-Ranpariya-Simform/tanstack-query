"use client";

import { BookmarkPlus, Trash2 } from "lucide-react";
import { useQueries } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import { useFavoritesStore } from "@/features/favorites/store/favorites.store";
import { movieOptions } from "@/features/movies/queries/movie.options";

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useFavoritesStore();

  const movieQueries = useQueries({
    queries: watchlist.map((id) => ({
      ...movieOptions.detail(id),
    })),
  });

  const isLoading = movieQueries.some((q) => q.isLoading);
  const movies = movieQueries.filter((q) => q.data).map((q) => q.data!);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Watchlist</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Movies you want to watch — mutation & cache demo
          </p>
        </div>
        {watchlist.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => watchlist.forEach((id) => removeFromWatchlist(id))}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        {isLoading && watchlist.length > 0 && (
          <MovieGridSkeleton count={watchlist.length} />
        )}

        {movies.length > 0 && <MovieGrid movies={movies} />}

        {watchlist.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <BookmarkPlus className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">Empty Watchlist</h3>
            <p className="text-sm text-muted-foreground">
              Click the bookmark icon on any movie to add it here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
