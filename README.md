# MovieQ — TanStack Query v5 Showcase

A production-grade reference architecture demonstrating **TanStack Query v5** with **Next.js App Router**, built around a movie browsing experience powered by the TMDB API.

> **The Ultimate TanStack Query Demo** — every important feature developers use in production, implemented in one project.

---

## Tech Stack

| Layer         | Technology                  |
| ------------- | --------------------------- |
| Framework     | Next.js 16 (App Router)     |
| Language      | TypeScript                  |
| Styling       | Tailwind CSS v4 + shadcn/ui |
| Data Fetching | TanStack Query v5           |
| HTTP Client   | Axios                       |
| Validation    | Zod                         |
| UI State      | Zustand                     |
| Theming       | Custom (dark-first)         |
| Icons         | Lucide React                |
| API           | TMDB (The Movie Database)   |

---

## Getting Started

```bash
# Install dependencies
npm install

# Add your TMDB API key
cp .env.local.example .env.local
# Edit .env.local and set NEXT_PUBLIC_TMDB_API_KEY

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## TanStack Query Features

### ✅ Core Concepts

| Feature               | Where                                          | Description                                                                             |
| --------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| **QueryClient Setup** | `src/lib/tanstack/query-client.tsx`            | Singleton client with default staleTime, gcTime, retry, and refetchOnWindowFocus config |
| **Query Keys**        | `src/features/movies/queries/movie.keys.ts`    | Hierarchical key factory: `movieKeys.detail(id)`, `movieKeys.search(query)`, etc.       |
| **Query Options**     | `src/features/movies/queries/movie.options.ts` | `queryOptions()` and `infiniteQueryOptions()` factories with per-query config           |
| **Custom Hooks**      | `src/features/movies/hooks/`                   | `useMovie()`, `useTrendingMovies()`, etc. — never expose raw query config to components |
| **DevTools**          | `query-client.tsx`                             | `ReactQueryDevtools` integrated with `initialIsOpen={false}`                            |

### ✅ Server-Side Rendering & Hydration

| Feature                  | Where                                  | Description                                                                                |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------ |
| **SSR Prefetch**         | `src/app/page.tsx`                     | Server component calls `prefetchQuery()` for 5 parallel queries before render              |
| **HydrationBoundary**    | `page.tsx`, `movie/[id]/page.tsx`      | `dehydrate(queryClient)` → `HydrationBoundary` → instant client render, zero loading flash |
| **Server QueryClient**   | `src/lib/tanstack/get-query-client.ts` | `React.cache()` ensures single QueryClient per server request                              |
| **Streaming + Suspense** | `movie/[id]/page.tsx`                  | Nested `<Suspense>` boundaries stream videos, reviews, and recommendations independently   |

### ✅ Query Patterns

| Feature                | Where                      | Description                                                                         |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------------------- |
| **useQuery**           | All pages                  | Standard data fetching with loading/error states                                    |
| **useQueries**         | Home, Favorites, Watchlist | Parallel independent queries — each with its own loading, error, and cache          |
| **useInfiniteQuery**   | Search, Movie Reviews      | `fetchNextPage()` with `getNextPageParam` for paginated data                        |
| **Dependent Queries**  | Person page                | `usePersonCredits(id)` only runs after person data loads (`enabled: !!id`)          |
| **Dynamic Query Keys** | Search, Discover           | Keys change with filters/query: `["movies", "discover", { genre: 28, year: 2024 }]` |

### ✅ Caching & Staleness

| Feature              | Where              | Description                                                                  |
| -------------------- | ------------------ | ---------------------------------------------------------------------------- |
| **Stale Time**       | `movie.options.ts` | Trending: 10min, Movie Detail: 30min, Genres: 24h, Search: 5min, Person: 1h  |
| **GC Time**          | `query-client.tsx` | Default 10 min garbage collection for inactive queries                       |
| **Placeholder Data** | Discover, Popular  | `placeholderData: (prev) => prev` — keeps old results visible during refetch |

### ✅ Data Fetching Strategies

| Feature                  | Where           | Description                                                                             |
| ------------------------ | --------------- | --------------------------------------------------------------------------------------- |
| **Prefetch on Hover**    | `MovieCard.tsx` | `queryClient.prefetchQuery()` preloads movie detail when user hovers a card             |
| **Polling**              | Now Playing     | `refetchInterval: 5min` keeps data fresh automatically                                  |
| **Background Refetch**   | Trending        | `refetchInterval: 10min` silently updates in the background                             |
| **Request Cancellation** | All API calls   | Every API function accepts `AbortSignal` — TanStack Query cancels on unmount/key change |
| **Retry Logic**          | Per-query       | Movie Detail: retry 2×, Search: no retry, Default: retry 1×                             |
| **Enabled Flag**         | Search          | `enabled: query.length > 0` — query only runs when input has text                       |

### ✅ Infinite Queries

| Feature                   | Where         | Description                                                              |
| ------------------------- | ------------- | ------------------------------------------------------------------------ |
| **Infinite Search**       | `/search`     | `useInfiniteQuery` with debounced input and `fetchNextPage()`            |
| **Infinite Reviews**      | `/movie/[id]` | Load more reviews with button, uses `hasNextPage` / `isFetchingNextPage` |
| **Intersection Observer** | Search page   | Auto-triggers `fetchNextPage()` when sentinel element enters viewport    |

### ✅ Cache Manipulation (Settings Playground)

| Feature                  | Where       | Description                                                                                      |
| ------------------------ | ----------- | ------------------------------------------------------------------------------------------------ |
| **invalidateQueries()**  | `/settings` | Mark all queries stale, trigger refetch                                                          |
| **refetchQueries()**     | `/settings` | Force refetch all active queries                                                                 |
| **removeQueries()**      | `/settings` | Remove inactive queries from cache                                                               |
| **resetQueries()**       | `/settings` | Reset queries to initial state                                                                   |
| **clear()**              | `/settings` | Wipe entire cache                                                                                |
| **Cache Inspector**      | `/settings` | Live view of all cached queries with status (active/stale/inactive), per-query invalidate/remove |
| **Query Filters**        | `/settings` | Filter by active, stale, or inactive state                                                       |
| **Window Focus Refetch** | `/settings` | Toggle `refetchOnWindowFocus` on/off dynamically via `setDefaultOptions`                         |
| **Network Status**       | `/settings` | Simulate offline/online with visual indicator                                                    |

### ✅ Select Transformations

| Feature            | Where       | Description                                                                                   |
| ------------------ | ----------- | --------------------------------------------------------------------------------------------- |
| **Data Transform** | Person page | Sorts person credits by popularity, deduplicates, and slices top 20 — no extra utility needed |

### ✅ Mutations & Optimistic Updates

| Feature                | Where                                               | Description                                                                           |
| ---------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **useMutation**        | `features/favorites/hooks/useFavoritesMutations.ts` | Toggle favorite/watchlist via mutation hooks instead of direct store calls            |
| **Optimistic Updates** | `onMutate` callback                                 | Instantly toggles UI state before API resolves — no loading delay for the user        |
| **Rollback on Error**  | `onError` callback                                  | Reverts optimistic change if mutation fails (10% simulated failure rate for demo)     |
| **Cache Invalidation** | `onSettled` callback                                | `invalidateQueries()` after mutation settles to ensure cache consistency              |
| **Cancel In-Flight**   | `onMutate` callback                                 | `cancelQueries()` prevents race conditions between mutations and background refetches |
| **Pending State**      | `MovieCard.tsx`, `MovieHero.tsx`                    | `isPending` disables buttons during mutation to prevent double-clicks                 |

### ✅ Error Handling

| Feature                | Where                                 | Description                                                               |
| ---------------------- | ------------------------------------- | ------------------------------------------------------------------------- |
| **ErrorFallback**      | `components/shared/ErrorFallback.tsx` | Reusable error UI with retry button calling `refetch()`                   |
| **Per-Section Errors** | Home page                             | Each section (Trending, Popular, etc.) handles errors independently       |
| **Loading Skeletons**  | All pages                             | `MovieCardSkeleton` and `MovieGridSkeleton` — per-section, not page-level |

---

## Architecture

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home — SSR + Parallel Queries
│   ├── search/                   # Search — Infinite Queries + Debounce
│   ├── discover/                 # Discover — Dynamic Keys + Pagination
│   ├── movie/[id]/               # Detail — Suspense Streaming + Prefetch
│   ├── person/[id]/              # Person — Dependent Queries + Select
│   ├── categories/               # Genres — Long Stale Time
│   ├── favorites/                # Favorites — useQueries Batch
│   ├── watchlist/                # Watchlist — useQueries Batch
│   └── settings/                 # Playground — Cache Inspector
├── features/
│   ├── movies/
│   │   ├── api/                  # Axios API functions (never in components)
│   │   ├── hooks/                # Custom hooks wrapping query options
│   │   ├── queries/              # Key factory + Options factory
│   │   ├── types/                # Zod schemas + TypeScript types
│   │   └── components/           # Feature-specific UI
│   ├── people/
│   │   ├── api/
│   │   ├── hooks/
│   │   └── queries/
│   └── favorites/
│       ├── hooks/                # useMutation hooks (optimistic updates)
│       └── store/                # Zustand persisted store
├── components/
│   ├── shared/                   # MovieCard, MovieGrid, Sidebar, etc.
│   └── ui/                       # shadcn/ui primitives
└── lib/
    ├── tanstack/                 # QueryClient, Providers, SSR helper
    ├── axios.ts                  # TMDB API client
    ├── constants.ts              # Stale times, refetch intervals, image URLs
    └── hooks.ts                  # useDebounce, useIntersectionObserver
```

### Data Flow

```
Component → Custom Hook → Query Options Factory → API Function → Axios → TMDB
              ↑                    ↑
         useQuery()          queryOptions()
         useInfiniteQuery()  infiniteQueryOptions()
         useQueries()
         useMutation()       (optimistic update → rollback → invalidate)
```

**Never:** `Component → axios.get()` or `Component → fetch()`
**Always:** `Component → Hook → Query Options → API`

---

## Pages

| Route          | Page         | Key TQ Features                                                            |
| -------------- | ------------ | -------------------------------------------------------------------------- |
| `/`            | Home         | SSR prefetch, HydrationBoundary, useQueries, hover prefetch                |
| `/search`      | Search       | useInfiniteQuery, debounce, enabled, request cancellation, infinite scroll |
| `/discover`    | Discover     | Dynamic query keys, placeholderData, pagination, URL sync                  |
| `/movie/[id]`  | Movie Detail | SSR prefetch, Suspense streaming, parallel sections, infinite reviews      |
| `/person/[id]` | Person       | Dependent queries, select transformations                                  |
| `/categories`  | Categories   | Long stale time (24h), static query                                        |
| `/favorites`   | Favorites    | useQueries batch fetch, Zustand integration                                |
| `/watchlist`   | Watchlist    | useQueries batch fetch, Zustand integration                                |
| `/settings`    | Playground   | Cache inspector, invalidation, refetch, offline mode, query filters        |

---

## Environment Variables

```env
NEXT_PUBLIC_TMDB_API_KEY=       # Required — get free at themoviedb.org
NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

---

## Scripts

```bash
npm run dev       # Start dev server (Turbopack)
npm run build     # Production build
npm run start     # Start production server
npm run lint      # ESLint
```
