import { useQueries } from "@tanstack/react-query";
import { movieOptions } from "../queries/movie.options";

export function useHomePageMovies() {
  return useQueries({
    queries: [
      movieOptions.trending(),
      movieOptions.popular(),
      movieOptions.nowPlaying(),
      movieOptions.topRated(),
      movieOptions.upcoming(),
    ],
  });
}
