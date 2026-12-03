import { useQuery } from "@tanstack/react-query";
import { movieOptions, genreOptions } from "../queries/movie.options";
import type { DiscoverFilters } from "../types/movie.types";

export function useDiscoverMovies(filters: DiscoverFilters) {
  return useQuery(movieOptions.discover(filters));
}

export function useMovieGenres() {
  return useQuery(genreOptions.movieGenres());
}
