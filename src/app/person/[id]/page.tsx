"use client";

import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getImageUrl, IMAGE_SIZES } from "@/lib/constants";
import { usePerson, usePersonCredits } from "@/features/people/hooks/usePerson";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PersonPage({ params }: Props) {
  const { id } = await params;
  return <PersonContent personId={Number(id)} />;
}

function PersonContent({ personId }: { personId: number }) {
  // Dependent query: credits only fetched after person is loaded
  const { data: person, isLoading: personLoading } = usePerson(personId);
  const { data: credits, isLoading: creditsLoading } =
    usePersonCredits(personId);

  if (personLoading) {
    return (
      <div className="flex gap-8">
        <Skeleton className="h-96 w-64 rounded-lg shrink-0" />
        <div className="space-y-4 flex-1">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!person) return <p className="text-destructive">Person not found</p>;

  // Select transformation: sort by popularity, dedupe
  const knownForMovies = credits?.cast
    ? [...credits.cast]
        .sort((a, b) => b.popularity - a.popularity)
        .filter(
          (movie, index, self) =>
            index === self.findIndex((m) => m.id === movie.id),
        )
        .slice(0, 20)
    : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Profile Image */}
        <div className="shrink-0">
          <Image
            src={getImageUrl(person.profile_path, IMAGE_SIZES.profile.large)}
            alt={person.name}
            width={256}
            height={384}
            className="rounded-lg shadow-lg"
          />
        </div>

        {/* Info */}
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold">{person.name}</h1>

          <div className="flex flex-wrap gap-3">
            <Badge variant="secondary">{person.known_for_department}</Badge>
            {person.birthday && (
              <Badge variant="outline" className="gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(person.birthday).toLocaleDateString()}
                {person.deathday &&
                  ` — ${new Date(person.deathday).toLocaleDateString()}`}
              </Badge>
            )}
            {person.place_of_birth && (
              <Badge variant="outline" className="gap-1">
                <MapPin className="h-3 w-3" />
                {person.place_of_birth}
              </Badge>
            )}
          </div>

          {person.biography && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Biography</h2>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {person.biography}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Known For - demonstrates dependent queries */}
      {knownForMovies.length > 0 && (
        <section>
          <SectionHeader
            title="Known For"
            description="Movies sorted by popularity (dependent query)"
          />
          {creditsLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <MovieGrid movies={knownForMovies} />
          )}
        </section>
      )}
    </div>
  );
}
