import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="container py-8" role="status" aria-live="polite">
      <span className="sr-only">Loading booking form…</span>
      <div className="mx-auto max-w-3xl space-y-4">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="mt-6 h-12 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}
