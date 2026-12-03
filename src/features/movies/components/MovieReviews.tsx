"use client";

import { Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useMovieReviews } from "../hooks/useMovie";

export function MovieReviews({ movieId }: { movieId: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useMovieReviews(movieId);

  const reviews = data?.pages.flatMap((page) => page.results) ?? [];

  if (reviews.length === 0) return null;

  return (
    <section>
      <SectionHeader title="Reviews" />
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-lg border p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{review.author}</span>
              {review.author_details.rating && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  {review.author_details.rating}/10
                </span>
              )}
              <span className="text-xs text-muted-foreground ml-auto">
                {new Date(review.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-4">
              {review.content}
            </p>
          </div>
        ))}

        {hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            variant="outline"
            className="w-full"
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : (
              "Load More Reviews"
            )}
          </Button>
        )}
      </div>
    </section>
  );
}
