import { z } from "zod";

// Base TMDB response
export const tmdbPaginatedResponseSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  total_results: z.number(),
});

// Movie
export const movieSchema = z.object({
  id: z.number(),
  title: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
  release_date: z.string().optional().default(""),
  vote_average: z.number(),
  vote_count: z.number(),
  genre_ids: z.array(z.number()).optional(),
  popularity: z.number(),
  adult: z.boolean().optional(),
  original_language: z.string().optional(),
});

export type Movie = z.infer<typeof movieSchema>;

export const movieListResponseSchema = tmdbPaginatedResponseSchema.extend({
  results: z.array(movieSchema),
});

export type MovieListResponse = z.infer<typeof movieListResponseSchema>;

// Movie Details
export const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Genre = z.infer<typeof genreSchema>;

export const productionCompanySchema = z.object({
  id: z.number(),
  name: z.string(),
  logo_path: z.string().nullable(),
  origin_country: z.string(),
});

export const movieDetailSchema = movieSchema.extend({
  genres: z.array(genreSchema),
  runtime: z.number().nullable(),
  budget: z.number(),
  revenue: z.number(),
  status: z.string(),
  tagline: z.string().nullable(),
  homepage: z.string().nullable(),
  imdb_id: z.string().nullable(),
  production_companies: z.array(productionCompanySchema),
  spoken_languages: z.array(
    z.object({
      english_name: z.string(),
      iso_639_1: z.string(),
      name: z.string(),
    }),
  ),
});

export type MovieDetail = z.infer<typeof movieDetailSchema>;

// Cast & Crew
export const castMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  character: z.string(),
  profile_path: z.string().nullable(),
  order: z.number(),
});

export type CastMember = z.infer<typeof castMemberSchema>;

export const crewMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  job: z.string(),
  department: z.string(),
  profile_path: z.string().nullable(),
});

export type CrewMember = z.infer<typeof crewMemberSchema>;

export const creditsResponseSchema = z.object({
  id: z.number(),
  cast: z.array(castMemberSchema),
  crew: z.array(crewMemberSchema),
});

export type CreditsResponse = z.infer<typeof creditsResponseSchema>;

// Videos
export const videoSchema = z.object({
  id: z.string(),
  key: z.string(),
  name: z.string(),
  site: z.string(),
  type: z.string(),
  official: z.boolean(),
});

export type Video = z.infer<typeof videoSchema>;

// Reviews
export const reviewSchema = z.object({
  id: z.string(),
  author: z.string(),
  content: z.string(),
  created_at: z.string(),
  author_details: z.object({
    name: z.string(),
    username: z.string(),
    avatar_path: z.string().nullable(),
    rating: z.number().nullable(),
  }),
});

export type Review = z.infer<typeof reviewSchema>;

export const reviewListResponseSchema = tmdbPaginatedResponseSchema.extend({
  results: z.array(reviewSchema),
});

export type ReviewListResponse = z.infer<typeof reviewListResponseSchema>;

// Person
export const personSchema = z.object({
  id: z.number(),
  name: z.string(),
  biography: z.string(),
  birthday: z.string().nullable(),
  deathday: z.string().nullable(),
  place_of_birth: z.string().nullable(),
  profile_path: z.string().nullable(),
  known_for_department: z.string(),
  popularity: z.number(),
});

export type Person = z.infer<typeof personSchema>;

export const personCreditsSchema = z.object({
  cast: z.array(
    movieSchema.extend({
      character: z.string().optional(),
    }),
  ),
});

export type PersonCredits = z.infer<typeof personCreditsSchema>;

// Genre list
export const genreListResponseSchema = z.object({
  genres: z.array(genreSchema),
});

export type GenreListResponse = z.infer<typeof genreListResponseSchema>;

// Discover filters
export interface DiscoverFilters {
  genre?: number;
  year?: number;
  sort_by?: string;
  vote_average_gte?: number;
  vote_average_lte?: number;
  with_original_language?: string;
  page?: number;
}
