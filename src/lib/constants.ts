export const TMDB_IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p";

export const IMAGE_SIZES = {
  poster: {
    small: "w185",
    medium: "w342",
    large: "w500",
    original: "original",
  },
  backdrop: {
    small: "w300",
    medium: "w780",
    large: "w1280",
    original: "original",
  },
  profile: {
    small: "w45",
    medium: "w185",
    large: "h632",
    original: "original",
  },
} as const;

export function getImageUrl(
  path: string | null,
  size: string = "w500",
): string {
  if (!path) return "/no-image.png";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export const STALE_TIMES = {
  trending: 10 * 60 * 1000, // 10 minutes
  movieDetail: 30 * 60 * 1000, // 30 minutes
  genres: 24 * 60 * 60 * 1000, // 24 hours
  search: 5 * 60 * 1000, // 5 minutes
  person: 60 * 60 * 1000, // 1 hour
} as const;

export const REFETCH_INTERVALS = {
  nowPlaying: 5 * 60 * 1000, // 5 minutes polling
  trending: 10 * 60 * 1000, // 10 minutes background refetch
} as const;
