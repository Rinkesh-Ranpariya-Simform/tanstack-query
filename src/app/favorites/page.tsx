"use client";

import { Heart, Trash2 } from "lucide-react";
import { useQueries } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import { useFavoritesStore } from "@/features/favorites/store/favorites.store";
import { movieOptions } from "@/features/movies/queries/movie.options";

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavoritesStore();

  const movieQueries = useQueries({
    queries: favorites.map((id) => ({
      ...movieOptions.detail(id),
    })),
  });

  const isLoading = movieQueries.some((q) => q.isLoading);
  const movies = movieQueries.filter((q) => q.data).map((q) => q.data!);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Favorites</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your saved movies — optimistic UI with mutations
          </p>
        </div>
        {favorites.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => favorites.forEach((id) => removeFavorite(id))}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        {isLoading && favorites.length > 0 && (
          <MovieGridSkeleton count={favorites.length} />
        )}

        {movies.length > 0 && <MovieGrid movies={movies} />}

        {favorites.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">No Favorites Yet</h3>
            <p className="text-sm text-muted-foreground">
              Click the heart icon on any movie to add it here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
