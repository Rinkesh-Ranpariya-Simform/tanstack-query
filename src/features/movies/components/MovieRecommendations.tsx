"use client";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { useMovieRecommendations } from "../hooks/useMovie";

export function MovieRecommendations({ movieId }: { movieId: number }) {
  const { data } = useMovieRecommendations(movieId);

  if (!data || data.results.length === 0) return null;

  return (
    <section>
      <SectionHeader title="Recommendations" />
      <MovieGrid movies={data.results.slice(0, 10)} />
    </section>
  );
}
