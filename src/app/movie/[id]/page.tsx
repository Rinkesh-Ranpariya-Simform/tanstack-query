import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/tanstack/get-query-client";
import { movieOptions } from "@/features/movies/queries/movie.options";
import { MovieHero } from "@/features/movies/components/MovieHero";
import { MovieCast } from "@/features/movies/components/MovieCast";
import { MovieVideos } from "@/features/movies/components/MovieVideos";
import { MovieReviews } from "@/features/movies/components/MovieReviews";
import { MovieRecommendations } from "@/features/movies/components/MovieRecommendations";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const movieId = Number(id);
  const queryClient = getQueryClient();

  // Prefetch movie detail and credits on the server
  await Promise.all([
    queryClient.prefetchQuery(movieOptions.detail(movieId)),
    queryClient.prefetchQuery(movieOptions.credits(movieId)),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieHero movieId={movieId} />

      <div className="mt-8 space-y-10">
        <MovieCast movieId={movieId} />

        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="aspect-video" />
                <Skeleton className="aspect-video" />
              </div>
            </div>
          }
        >
          <MovieVideos movieId={movieId} />
        </Suspense>

        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </div>
          }
        >
          <MovieReviews movieId={movieId} />
        </Suspense>

        <Suspense fallback={<MovieGridSkeleton count={5} />}>
          <MovieRecommendations movieId={movieId} />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}
