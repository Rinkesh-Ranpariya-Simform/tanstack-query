"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  useDiscoverMovies,
  useMovieGenres,
} from "@/features/movies/hooks/useDiscover";
import { MovieGrid } from "@/components/shared/MovieGrid";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";
import type { DiscoverFilters } from "@/features/movies/types/movie.types";

const sortOptions = [
  { value: "popularity.desc", label: "Popularity (High)" },
  { value: "popularity.asc", label: "Popularity (Low)" },
  { value: "vote_average.desc", label: "Rating (High)" },
  { value: "vote_average.asc", label: "Rating (Low)" },
  { value: "primary_release_date.desc", label: "Newest" },
  { value: "primary_release_date.asc", label: "Oldest" },
  { value: "revenue.desc", label: "Revenue (High)" },
];

function FilterSelect({
  value,
  onValueChange,
  options,
  placeholder,
  className,
}: {
  value: string;
  onValueChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  className?: string;
}) {
  return (
    <Select
      value={value}
      onValueChange={(v) => v !== null && onValueChange(v)}
      items={options}
    >
      {" "}
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function DiscoverContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<DiscoverFilters>({
    genre: searchParams.get("genre")
      ? Number(searchParams.get("genre"))
      : undefined,
    year: searchParams.get("year")
      ? Number(searchParams.get("year"))
      : undefined,
    sort_by: searchParams.get("sort_by") || "popularity.desc",
    vote_average_gte: searchParams.get("rating")
      ? Number(searchParams.get("rating"))
      : undefined,
    page: 1,
  });

  const { data, isLoading, isError, error } = useDiscoverMovies(filters);
  const { data: genreData } = useMovieGenres();

  const updateFilter = (key: keyof DiscoverFilters, value: unknown) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    setFilters(newFilters);

    const params = new URLSearchParams();
    if (newFilters.genre) params.set("genre", String(newFilters.genre));
    if (newFilters.year) params.set("year", String(newFilters.year));
    if (newFilters.sort_by) params.set("sort_by", newFilters.sort_by);
    if (newFilters.vote_average_gte)
      params.set("rating", String(newFilters.vote_average_gte));
    router.replace(`/discover?${params.toString()}`);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Discover</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Advanced filtering with dynamic query keys
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 p-4 rounded-lg border bg-muted/30">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          {/* Genre */}
          <FilterSelect
            value={filters.genre ? String(filters.genre) : "all"}
            onValueChange={(v) =>
              updateFilter("genre", v === "all" ? undefined : Number(v))
            }
            options={[
              { value: "all", label: "All Genres" },
              ...(genreData?.genres.map((g) => ({
                value: String(g.id),
                label: g.name,
              })) || []),
            ]}
            placeholder="Genre"
            className="w-[150px]"
          />

          {/* Year */}
          <FilterSelect
            value={filters.year ? String(filters.year) : "all"}
            onValueChange={(v) =>
              updateFilter("year", v === "all" ? undefined : Number(v))
            }
            options={[
              { value: "all", label: "All Years" },
              ...years.map((y) => ({ value: String(y), label: String(y) })),
            ]}
            placeholder="Year"
            className="w-[120px]"
          />

          {/* Sort */}
          <FilterSelect
            value={filters.sort_by || "popularity.desc"}
            onValueChange={(v) => updateFilter("sort_by", v)}
            options={sortOptions}
            placeholder="Sort By"
            className="w-[180px]"
          />

          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Min Rating:</span>
            <Slider
              className="w-[100px]"
              value={[filters.vote_average_gte || 0]}
              max={10}
              step={1}
              onValueChange={(value) => {
                const v = Array.isArray(value) ? value[0] : value;
                updateFilter("vote_average_gte", v || undefined);
              }}
            />
            <span className="text-xs font-medium w-4">
              {filters.vote_average_gte || 0}
            </span>
          </div>
        </div>

        {/* Results */}
        {isLoading && <MovieGridSkeleton count={20} />}

        {isError && (
          <p className="text-sm text-destructive">Error: {error.message}</p>
        )}

        {data && (
          <>
            <p className="text-sm text-muted-foreground">
              {data.total_results} movies found
            </p>
            <MovieGrid movies={data.results} />

            {/* Pagination */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button
                variant="outline"
                disabled={filters.page === 1}
                onClick={() =>
                  setFilters((f) => ({ ...f, page: (f.page || 1) - 1 }))
                }
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {data.page} of {data.total_pages}
              </span>
              <Button
                variant="outline"
                disabled={data.page >= data.total_pages}
                onClick={() =>
                  setFilters((f) => ({ ...f, page: (f.page || 1) + 1 }))
                }
              >
                Next
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
