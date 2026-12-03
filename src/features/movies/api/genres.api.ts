import { tmdbClient } from "@/lib/axios";
import type { GenreListResponse } from "../types/movie.types";

export async function getMovieGenres(
  signal?: AbortSignal,
): Promise<GenreListResponse> {
  const { data } = await tmdbClient.get("/genre/movie/list", { signal });
  return data;
}
