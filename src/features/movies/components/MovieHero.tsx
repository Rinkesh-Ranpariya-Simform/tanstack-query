"use client";

import Image from "next/image";
import { Star, Clock, Calendar, Heart, BookmarkPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getImageUrl, IMAGE_SIZES } from "@/lib/constants";
import { useMovie } from "../hooks/useMovie";
import { useFavoritesStore } from "@/features/favorites/store/favorites.store";
import {
  useToggleFavorite,
  useToggleWatchlist,
} from "@/features/favorites/hooks/useFavoritesMutations";

function formatRuntime(minutes: number | null): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function MovieHero({ movieId }: { movieId: number }) {
  const { data: movie, isLoading, isError } = useMovie(movieId);
  const { isFavorite, isInWatchlist } = useFavoritesStore();
  const favoriteMutation = useToggleFavorite();
  const watchlistMutation = useToggleWatchlist();

  if (isLoading) {
    return (
      <div className="relative h-[60vh] rounded-xl overflow-hidden">
        <Skeleton className="w-full h-full" />
      </div>
    );
  }

  if (isError || !movie) {
    return <p className="text-destructive">Failed to load movie details</p>;
  }

  return (
    <div className="relative">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10 h-[60vh] overflow-hidden rounded-xl">
        <Image
          src={getImageUrl(movie.backdrop_path, IMAGE_SIZES.backdrop.large)}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-8 pt-[30vh]">
        {/* Poster */}
        <div className="shrink-0">
          <Image
            src={getImageUrl(movie.poster_path, IMAGE_SIZES.poster.large)}
            alt={movie.title}
            width={300}
            height={450}
            className="rounded-lg shadow-2xl"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold">{movie.title}</h1>

          {movie.tagline && (
            <p className="text-lg text-muted-foreground italic">
              &ldquo;{movie.tagline}&rdquo;
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary" className="gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {movie.vote_average.toFixed(1)}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" />
              {formatRuntime(movie.runtime)}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Calendar className="h-3 w-3" />
              {movie.release_date
                ? new Date(movie.release_date).getFullYear()
                : "TBA"}
            </Badge>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <Badge key={genre.id}>{genre.name}</Badge>
            ))}
          </div>

          {/* Overview */}
          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            {movie.overview}
          </p>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              variant={isFavorite(movie.id) ? "default" : "outline"}
              onClick={() => favoriteMutation.mutate(movie.id)}
              disabled={favoriteMutation.isPending}
            >
              <Heart
                className={`h-4 w-4 mr-2 ${
                  isFavorite(movie.id) ? "fill-current" : ""
                }`}
              />
              {isFavorite(movie.id) ? "Favorited" : "Favorite"}
            </Button>
            <Button
              variant={isInWatchlist(movie.id) ? "default" : "outline"}
              onClick={() => watchlistMutation.mutate(movie.id)}
              disabled={watchlistMutation.isPending}
            >
              <BookmarkPlus className="h-4 w-4 mr-2" />
              {isInWatchlist(movie.id) ? "In Watchlist" : "Watchlist"}
            </Button>
          </div>

          {/* Facts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div>
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="text-sm font-medium">{movie.status}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="text-sm font-medium">
                {movie.budget > 0
                  ? `$${(movie.budget / 1_000_000).toFixed(0)}M`
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Revenue</p>
              <p className="text-sm font-medium">
                {movie.revenue > 0
                  ? `$${(movie.revenue / 1_000_000).toFixed(0)}M`
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Language</p>
              <p className="text-sm font-medium">
                {movie.spoken_languages?.[0]?.english_name || "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
