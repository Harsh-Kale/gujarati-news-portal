import { Skeleton } from '@/components/ui/skeleton';

export function ArticleGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">સમાચાર લોડ થઈ રહ્યા છે… (Loading)</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex flex-col gap-3">
          <Skeleton className="aspect-[3/2] w-full" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      ))}
    </div>
  );
}
