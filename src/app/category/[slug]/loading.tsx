import { ArticleGridSkeleton } from '@/components/article-grid-skeleton';

export default function Loading() {
  return (
    <div className="container py-8">
      <ArticleGridSkeleton />
    </div>
  );
}
