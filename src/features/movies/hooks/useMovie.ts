import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { movieOptions } from "../queries/movie.options";

export function useMovie(id: number) {
  return useQuery(movieOptions.detail(id));
}

export function useMovieCredits(id: number) {
  return useQuery(movieOptions.credits(id));
}

export function useMovieVideos(id: number) {
  return useQuery(movieOptions.videos(id));
}

export function useMovieReviews(id: number) {
  return useInfiniteQuery(movieOptions.reviews(id));
}

export function useMovieRecommendations(id: number) {
  return useQuery(movieOptions.recommendations(id));
}
