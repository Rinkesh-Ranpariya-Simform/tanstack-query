import { tmdbClient } from "@/lib/axios";
import type {
  Person,
  PersonCredits,
} from "@/features/movies/types/movie.types";

export async function getPersonDetail(
  id: number,
  signal?: AbortSignal,
): Promise<Person> {
  const { data } = await tmdbClient.get(`/person/${id}`, { signal });
  return data;
}

export async function getPersonMovieCredits(
  id: number,
  signal?: AbortSignal,
): Promise<PersonCredits> {
  const { data } = await tmdbClient.get(`/person/${id}/movie_credits`, {
    signal,
  });
  return data;
}
