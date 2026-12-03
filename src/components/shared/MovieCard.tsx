"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, BookmarkPlus, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getImageUrl, IMAGE_SIZES } from "@/lib/constants";
import { useFavoritesStore } from "@/features/favorites/store/favorites.store";
import {
  useToggleFavorite,
  useToggleWatchlist,
} from "@/features/favorites/hooks/useFavoritesMutations";
import { useQueryClient } from "@tanstack/react-query";
import { movieKeys } from "@/features/movies/queries/movie.keys";
import { getMovieDetail } from "@/features/movies/api/movies.api";
import type { Movie } from "@/features/movies/types/movie.types";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const queryClient = useQueryClient();
  const { isFavorite, isInWatchlist } = useFavoritesStore();
  const favoriteMutation = useToggleFavorite();
  const watchlistMutation = useToggleWatchlist();

  const handlePrefetch = () => {
    queryClient.prefetchQuery({
      queryKey: movieKeys.detail(movie.id),
      queryFn: () => getMovieDetail(movie.id),
      staleTime: 30 * 60 * 1000,
    });
  };

  return (
    <Card
      className="group relative overflow-hidden border-0 bg-transparent"
      onMouseEnter={handlePrefetch}
    >
      <CardContent className="p-0">
        <Link href={`/movie/${movie.id}`}>
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg">
            <Image
              src={getImageUrl(movie.poster_path, IMAGE_SIZES.poster.medium)}
              alt={movie.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full transition-transform group-hover:translate-y-0">
              <p className="text-sm text-white line-clamp-3">
                {movie.overview}
              </p>
            </div>
          </div>
        </Link>

        {/* Action buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              favoriteMutation.mutate(movie.id);
            }}
            disabled={favoriteMutation.isPending}
            className="cursor-pointer rounded-full bg-black/60 p-1.5 backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <Heart
              className={`h-4 w-4 ${
                isFavorite(movie.id)
                  ? "fill-red-500 text-red-500"
                  : "text-white"
              }`}
            />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              watchlistMutation.mutate(movie.id);
            }}
            disabled={watchlistMutation.isPending}
            className="cursor-pointer rounded-full bg-black/60 p-1.5 backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <BookmarkPlus
              className={`h-4 w-4 ${
                isInWatchlist(movie.id)
                  ? "fill-yellow-500 text-yellow-500"
                  : "text-white"
              }`}
            />
          </button>
        </div>

        {/* Rating badge */}
        <Badge className="absolute top-2 left-2 gap-1 bg-black/60 backdrop-blur-sm">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          {movie.vote_average.toFixed(1)}
        </Badge>

        {/* Title */}
        <div className="mt-2 space-y-1">
          <Link href={`/movie/${movie.id}`}>
            <h3 className="text-sm font-medium line-clamp-1 hover:text-primary transition-colors">
              {movie.title}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground">
            {movie.release_date
              ? new Date(movie.release_date).getFullYear()
              : "TBA"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
