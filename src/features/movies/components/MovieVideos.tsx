"use client";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { useMovieVideos } from "../hooks/useMovie";

export function MovieVideos({ movieId }: { movieId: number }) {
  const { data } = useMovieVideos(movieId);

  const trailers =
    data?.results.filter(
      (v) =>
        v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"),
    ) ?? [];

  if (trailers.length === 0) return null;

  return (
    <section>
      <SectionHeader title="Videos" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trailers.slice(0, 4).map((video) => (
          <div
            key={video.id}
            className="relative aspect-video rounded-lg overflow-hidden"
          >
            <iframe
              src={`https://www.youtube.com/embed/${video.key}`}
              title={video.name}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </section>
  );
}
