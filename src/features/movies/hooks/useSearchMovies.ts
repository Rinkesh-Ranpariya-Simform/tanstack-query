import { useInfiniteQuery } from "@tanstack/react-query";
import { movieOptions } from "../queries/movie.options";

export function useInfiniteSearchMovies(query: string) {
  return useInfiniteQuery(movieOptions.infiniteSearch(query));
}
