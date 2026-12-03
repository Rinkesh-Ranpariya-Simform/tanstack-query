import { Suspense } from "react";
import { SearchContent } from "./search-content";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";

export default function SearchPage() {
  return (
    <Suspense fallback={<MovieGridSkeleton count={10} />}>
      <SearchContent />
    </Suspense>
  );
}
