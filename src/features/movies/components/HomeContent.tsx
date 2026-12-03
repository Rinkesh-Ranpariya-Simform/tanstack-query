"use client";

import { useHomePageMovies } from "@/features/movies/hooks/useMovieLists";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ErrorFallback } from "@/components/shared/ErrorFallback";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const sections = [
  { title: "Trending Today", key: 0 },
  { title: "Popular", key: 1 },
  { title: "Now Playing", key: 2 },
  { title: "Top Rated", key: 3 },
  { title: "Upcoming", key: 4 },
];

export function HomeContent() {
  const results = useHomePageMovies();

  return (
    <div className="space-y-10">
      {sections.map((section) => {
        const query = results[section.key];

        return (
          <section key={section.title}>
            <SectionHeader
              title={section.title}
              action={
                <Link href="/discover">
                  <Button variant="ghost" size="sm">
                    See All <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              }
            />

            {query.isLoading && <MovieGridSkeleton count={5} />}

            {query.isError && (
              <ErrorFallback
                error={query.error}
                resetErrorBoundary={() => query.refetch()}
                message={`Failed to load ${section.title}`}
              />
            )}

            {query.data && (
              <MovieGrid movies={query.data.results.slice(0, 10)} />
            )}
          </section>
        );
      })}
    </div>
  );
}
