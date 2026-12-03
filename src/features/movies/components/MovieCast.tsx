"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getImageUrl, IMAGE_SIZES } from "@/lib/constants";
import { useMovieCredits } from "../hooks/useMovie";

export function MovieCast({ movieId }: { movieId: number }) {
  const { data, isLoading } = useMovieCredits(movieId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-32" />
        <div className="flex gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="shrink-0 space-y-2">
              <Skeleton className="h-32 w-24 rounded-lg" />
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.cast.length === 0) return null;

  return (
    <section>
      <SectionHeader title="Cast" />
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {data.cast.slice(0, 20).map((person) => (
            <Link
              key={person.id}
              href={`/person/${person.id}`}
              className="shrink-0 group"
            >
              <div className="relative h-36 w-24 overflow-hidden rounded-lg">
                <Image
                  src={getImageUrl(
                    person.profile_path,
                    IMAGE_SIZES.profile.medium,
                  )}
                  alt={person.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="96px"
                />
              </div>
              <p className="mt-1 text-xs font-medium truncate w-24">
                {person.name}
              </p>
              <p className="text-xs text-muted-foreground truncate w-24">
                {person.character}
              </p>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
