import { Suspense } from "react";
import { DiscoverContent } from "./discover-content";
import { MovieGridSkeleton } from "@/components/shared/MovieSkeleton";

export default function DiscoverPage() {
  return (
    <Suspense fallback={<MovieGridSkeleton count={20} />}>
      <DiscoverContent />
    </Suspense>
  );
}
