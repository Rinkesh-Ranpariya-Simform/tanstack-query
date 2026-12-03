import { QueryClient } from "@tanstack/react-query";
import { cache } from "react";

// Server-side query client - used in server components for prefetching
const getQueryClient = cache(
  () =>
    new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 60 * 1000,
          gcTime: 10 * 60 * 1000,
        },
      },
    }),
);

export { getQueryClient };
