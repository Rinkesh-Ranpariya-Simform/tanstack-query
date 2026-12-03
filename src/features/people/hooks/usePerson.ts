import { useQuery } from "@tanstack/react-query";
import { personOptions } from "../queries/people.options";

export function usePerson(id: number) {
  return useQuery(personOptions.detail(id));
}

export function usePersonCredits(id: number) {
  return useQuery(personOptions.credits(id));
}
