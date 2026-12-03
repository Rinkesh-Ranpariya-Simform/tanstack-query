import { queryOptions } from "@tanstack/react-query";
import { getPersonDetail, getPersonMovieCredits } from "../api/people.api";
import { personKeys } from "@/features/movies/queries/movie.keys";
import { STALE_TIMES } from "@/lib/constants";

export const personOptions = {
  detail: (id: number) =>
    queryOptions({
      queryKey: personKeys.detail(id),
      queryFn: ({ signal }) => getPersonDetail(id, signal),
      staleTime: STALE_TIMES.person,
    }),

  credits: (id: number) =>
    queryOptions({
      queryKey: personKeys.credits(id),
      queryFn: ({ signal }) => getPersonMovieCredits(id, signal),
      staleTime: STALE_TIMES.person,
      enabled: !!id,
    }),
};
