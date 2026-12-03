import { tmdbClient } from "@/lib/axios";
import type {
  MovieListResponse,
  MovieDetail,
  CreditsResponse,
  ReviewListResponse,
  Video,
  DiscoverFilters,
} from "../types/movie.types";

export async function getTrendingMovies(
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/trending/movie/day", { signal });
  return data;
}

export async function getPopularMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/movie/popular", {
    params: { page },
    signal,
  });
  return data;
}

export async function getNowPlayingMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/movie/now_playing", {
    params: { page },
    signal,
  });
  return data;
}

export async function getTopRatedMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/movie/top_rated", {
    params: { page },
    signal,
  });
  return data;
}

export async function getUpcomingMovies(
  page = 1,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/movie/upcoming", {
    params: { page },
    signal,
  });
  return data;
}

export async function getMovieDetail(
  id: number,
  signal?: AbortSignal,
): Promise<MovieDetail> {
  const { data } = await tmdbClient.get(`/movie/${id}`, { signal });
  return data;
}

export async function getMovieCredits(
  id: number,
  signal?: AbortSignal,
): Promise<CreditsResponse> {
  const { data } = await tmdbClient.get(`/movie/${id}/credits`, { signal });
  return data;
}

export async function getMovieVideos(
  id: number,
  signal?: AbortSignal,
): Promise<{ results: Video[] }> {
  const { data } = await tmdbClient.get(`/movie/${id}/videos`, { signal });
  return data;
}

export async function getMovieReviews(
  id: number,
  page = 1,
  signal?: AbortSignal,
): Promise<ReviewListResponse> {
  const { data } = await tmdbClient.get(`/movie/${id}/reviews`, {
    params: { page },
    signal,
  });
  return data;
}

export async function getMovieRecommendations(
  id: number,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get(`/movie/${id}/recommendations`, {
    signal,
  });
  return data;
}

export async function getSimilarMovies(
  id: number,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get(`/movie/${id}/similar`, { signal });
  return data;
}

export async function searchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const { data } = await tmdbClient.get("/search/movie", {
    params: { query, page },
    signal,
  });
  return data;
}

export async function discoverMovies(
  filters: DiscoverFilters,
  signal?: AbortSignal,
): Promise<MovieListResponse> {
  const params: Record<string, unknown> = {
    page: filters.page || 1,
  };
  if (filters.genre) params.with_genres = filters.genre;
  if (filters.year) params.primary_release_year = filters.year;
  if (filters.sort_by) params.sort_by = filters.sort_by;
  if (filters.vote_average_gte)
    params["vote_average.gte"] = filters.vote_average_gte;
  if (filters.vote_average_lte)
    params["vote_average.lte"] = filters.vote_average_lte;
  if (filters.with_original_language)
    params.with_original_language = filters.with_original_language;

  const { data } = await tmdbClient.get("/discover/movie", {
    params,
    signal,
  });
  return data;
}
