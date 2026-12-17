import Image from 'next/image';
import Link from 'next/link';
import type { Article, Category } from '@/lib/types';
import { cn, formatDateGu } from '@/lib/utils';

interface Props {
  article: Article;
  category?: Category;
  variant?: 'lead' | 'default' | 'compact';
  headingLevel?: 'h2' | 'h3';
}

export function ArticleCard({ article, category, variant = 'default', headingLevel: H = 'h3' }: Props) {
  const lead = variant === 'lead';
  return (
    <article className={cn('group relative flex flex-col gap-3', variant === 'compact' && 'border-b border-border pb-4')}>
      {variant !== 'compact' && (
        <div className={cn('relative overflow-hidden rounded-md bg-muted', lead ? 'aspect-[16/9]' : 'aspect-[3/2]')}>
          {article.imageUrl ? (
            <Image
              src={article.imageUrl}
              alt={article.imageAlt ?? ''}
              fill
              sizes={lead ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
              priority={lead}
            />
          ) : (
            <div aria-hidden className="flex h-full items-center justify-center bg-gradient-to-br from-primary/15 via-accent/10 to-muted">
              <span className="font-serif text-4xl font-bold text-primary/30">{category?.name ?? ''}</span>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-col gap-2">
        {category && <p className="text-xs font-semibold uppercase tracking-wide text-accent">{category.name}</p>}
        <H className={cn('font-serif font-bold leading-snug', lead ? 'text-2xl sm:text-3xl' : 'text-lg')}>
          {/* Stretched link: whole card is clickable, but only one link in the tab order. */}
          <Link
            href={`/news/${article.slug}`}
            className="after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {article.title}
          </Link>
        </H>
        {variant !== 'compact' && <p className={cn('text-muted-foreground', lead ? 'text-base' : 'line-clamp-2 text-sm')}>{article.summary}</p>}
        <time dateTime={article.publishedAt} className="text-xs text-muted-foreground">
          {formatDateGu(article.publishedAt)}
        </time>
      </div>
    </article>
  );
}
