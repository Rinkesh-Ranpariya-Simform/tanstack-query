import { queryOptions, infiniteQueryOptions } from "@tanstack/react-query";
import {
  getTrendingMovies,
  getPopularMovies,
  getNowPlayingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getMovieDetail,
  getMovieCredits,
  getMovieVideos,
  getMovieReviews,
  getMovieRecommendations,
  getSimilarMovies,
  searchMovies,
  discoverMovies,
} from "../api/movies.api";
import { getMovieGenres } from "../api/genres.api";
import { movieKeys, genreKeys } from "./movie.keys";
import { STALE_TIMES, REFETCH_INTERVALS } from "@/lib/constants";
import type { DiscoverFilters } from "../types/movie.types";

export const movieOptions = {
  trending: () =>
    queryOptions({
      queryKey: movieKeys.list("trending"),
      queryFn: ({ signal }) => getTrendingMovies(signal),
      staleTime: STALE_TIMES.trending,
      refetchInterval: REFETCH_INTERVALS.trending,
    }),

  popular: (page = 1) =>
    queryOptions({
      queryKey: [...movieKeys.list("popular"), page],
      queryFn: ({ signal }) => getPopularMovies(page, signal),
      staleTime: STALE_TIMES.trending,
      placeholderData: (previousData) => previousData,
    }),

  nowPlaying: (page = 1) =>
    queryOptions({
      queryKey: [...movieKeys.list("now_playing"), page],
      queryFn: ({ signal }) => getNowPlayingMovies(page, signal),
      refetchInterval: REFETCH_INTERVALS.nowPlaying,
    }),

  topRated: (page = 1) =>
    queryOptions({
      queryKey: [...movieKeys.list("top_rated"), page],
      queryFn: ({ signal }) => getTopRatedMovies(page, signal),
      staleTime: STALE_TIMES.trending,
    }),

  upcoming: (page = 1) =>
    queryOptions({
      queryKey: [...movieKeys.list("upcoming"), page],
      queryFn: ({ signal }) => getUpcomingMovies(page, signal),
      staleTime: STALE_TIMES.trending,
    }),

  detail: (id: number) =>
    queryOptions({
      queryKey: movieKeys.detail(id),
      queryFn: ({ signal }) => getMovieDetail(id, signal),
      staleTime: STALE_TIMES.movieDetail,
      retry: 2,
    }),

  credits: (id: number) =>
    queryOptions({
      queryKey: movieKeys.credits(id),
      queryFn: ({ signal }) => getMovieCredits(id, signal),
      staleTime: STALE_TIMES.movieDetail,
    }),

  videos: (id: number) =>
    queryOptions({
      queryKey: movieKeys.videos(id),
      queryFn: ({ signal }) => getMovieVideos(id, signal),
      staleTime: STALE_TIMES.movieDetail,
    }),

  reviews: (id: number) =>
    infiniteQueryOptions({
      queryKey: movieKeys.reviews(id),
      queryFn: ({ pageParam, signal }) =>
        getMovieReviews(id, pageParam, signal),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    }),

  recommendations: (id: number) =>
    queryOptions({
      queryKey: movieKeys.recommendations(id),
      queryFn: ({ signal }) => getMovieRecommendations(id, signal),
      staleTime: STALE_TIMES.movieDetail,
    }),

  similar: (id: number) =>
    queryOptions({
      queryKey: movieKeys.similar(id),
      queryFn: ({ signal }) => getSimilarMovies(id, signal),
      staleTime: STALE_TIMES.movieDetail,
    }),

  search: (query: string) =>
    queryOptions({
      queryKey: movieKeys.search(query),
      queryFn: ({ signal }) => searchMovies(query, 1, signal),
      enabled: query.length > 0,
      staleTime: STALE_TIMES.search,
      retry: false,
    }),

  infiniteSearch: (query: string) =>
    infiniteQueryOptions({
      queryKey: movieKeys.infinite(query),
      queryFn: ({ pageParam, signal }) =>
        searchMovies(query, pageParam, signal),
      initialPageParam: 1,
      enabled: query.length > 0,
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    }),

  discover: (filters: DiscoverFilters) =>
    queryOptions({
      queryKey: movieKeys.discover(filters),
      queryFn: ({ signal }) => discoverMovies(filters, signal),
      staleTime: STALE_TIMES.search,
      placeholderData: (previousData) => previousData,
    }),
};

export const genreOptions = {
  movieGenres: () =>
    queryOptions({
      queryKey: genreKeys.movieGenres(),
      queryFn: ({ signal }) => getMovieGenres(signal),
      staleTime: STALE_TIMES.genres,
    }),
};
