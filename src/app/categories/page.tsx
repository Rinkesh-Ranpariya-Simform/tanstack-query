"use client";

import Link from "next/link";
import { useMovieGenres } from "@/features/movies/hooks/useDiscover";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const genreIcons: Record<number, string> = {
  28: "💥",
  12: "🗺️",
  16: "🎨",
  35: "😂",
  80: "🔪",
  99: "📹",
  18: "🎭",
  10751: "👨‍👩‍👧",
  14: "🧙",
  36: "📜",
  27: "👻",
  10402: "🎵",
  9648: "🕵️",
  10749: "💕",
  878: "🚀",
  10770: "📺",
  53: "😰",
  10752: "⚔️",
  37: "🤠",
};

export default function CategoriesPage() {
  const { data, isLoading } = useMovieGenres();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse by genre — long stale time, cached for 24 hours
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {data?.genres.map((genre) => (
              <Link key={genre.id} href={`/discover?genre=${genre.id}`}>
                <Card className="h-full cursor-pointer transition-colors hover:border-primary/50 hover:bg-muted/50">
                  <CardContent className="flex items-center gap-3 p-4">
                    <span className="text-2xl">
                      {genreIcons[genre.id] || "🎬"}
                    </span>
                    <span className="font-medium">{genre.name}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
