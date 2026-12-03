"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useInfiniteSearchMovies } from "@/features/movies/hooks/useSearchMovies";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import { Button } from "@/components/ui/button";
import { useDebounce, useIntersectionObserver } from "@/lib/hooks";

export function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("query") || "";
  const [inputValue, setInputValue] = useState(initialQuery);
  const debouncedQuery = useDebounce(inputValue, 400);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    error,
  } = useInfiniteSearchMovies(debouncedQuery);

  const loadMoreRef = useIntersectionObserver(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    if (value) {
      router.replace(`/search?query=${encodeURIComponent(value)}`);
    } else {
      router.replace("/search");
    }
  };

  const allMovies = data?.pages.flatMap((page) => page.results) ?? [];
  const totalResults = data?.pages[0]?.total_results ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Search Movies</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Search with debounce, infinite scroll, and request cancellation
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-6">
        {/* Search Input */}
        <div className="relative max-w-lg">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for movies..."
            value={inputValue}
            onChange={handleInputChange}
            className="pl-10"
            autoFocus
          />
        </div>

        {/* Results */}
        {debouncedQuery && (
          <p className="text-sm text-muted-foreground">
            {totalResults > 0
              ? `Found ${totalResults} results for "${debouncedQuery}"`
              : isLoading
                ? "Searching..."
                : `No results for "${debouncedQuery}"`}
          </p>
        )}

        {isLoading && <MovieGridSkeleton count={10} />}

        {isError && (
          <p className="text-sm text-destructive">Error: {error.message}</p>
        )}

        {allMovies.length > 0 && <MovieGrid movies={allMovies} />}

        {/* Load More / Infinite Scroll Trigger */}
        {hasNextPage && (
          <div ref={loadMoreRef} className="flex justify-center py-6">
            <Button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              variant="outline"
            >
              {isFetchingNextPage ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading more...
                </>
              ) : (
                "Load More"
              )}
            </Button>
          </div>
        )}

        {/* Empty state */}
        {!debouncedQuery && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Search className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">Start searching</h3>
            <p className="text-sm text-muted-foreground">
              Type a movie name to search
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
