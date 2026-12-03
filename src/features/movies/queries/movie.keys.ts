import type { DiscoverFilters } from "../types/movie.types";

export const movieKeys = {
  all: ["movies"] as const,
  lists: () => [...movieKeys.all, "list"] as const,
  list: (type: string) => [...movieKeys.lists(), type] as const,
  details: () => [...movieKeys.all, "detail"] as const,
  detail: (id: number) => [...movieKeys.details(), id] as const,
  credits: (id: number) => [...movieKeys.detail(id), "credits"] as const,
  videos: (id: number) => [...movieKeys.detail(id), "videos"] as const,
  reviews: (id: number) => [...movieKeys.detail(id), "reviews"] as const,
  recommendations: (id: number) =>
    [...movieKeys.detail(id), "recommendations"] as const,
  similar: (id: number) => [...movieKeys.detail(id), "similar"] as const,
  search: (query: string) => [...movieKeys.all, "search", query] as const,
  discover: (filters: DiscoverFilters) =>
    [...movieKeys.all, "discover", filters] as const,
  infinite: (query: string) => [...movieKeys.all, "infinite", query] as const,
};

export const genreKeys = {
  all: ["genres"] as const,
  movieGenres: () => [...genreKeys.all, "movie"] as const,
};

export const personKeys = {
  all: ["people"] as const,
  detail: (id: number) => [...personKeys.all, "detail", id] as const,
  credits: (id: number) => [...personKeys.detail(id), "credits"] as const,
};
