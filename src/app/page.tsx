import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/tanstack/get-query-client";
import { movieOptions } from "@/features/movies/queries/movie.options";
import { HomeContent } from "@/features/movies/components/HomeContent";

export default async function HomePage() {
  const queryClient = getQueryClient();

  // SSR Prefetch - parallel prefetching for all sections
  await Promise.all([
    queryClient.prefetchQuery(movieOptions.trending()),
    queryClient.prefetchQuery(movieOptions.popular()),
    queryClient.prefetchQuery(movieOptions.nowPlaying()),
    queryClient.prefetchQuery(movieOptions.topRated()),
    queryClient.prefetchQuery(movieOptions.upcoming()),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Discover Movies</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Explore trending, popular, and upcoming movies
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-6">
        <HomeContent />
      </div>
    </HydrationBoundary>
  );
}
