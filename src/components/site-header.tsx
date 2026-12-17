import Link from 'next/link';
import { Megaphone } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import type { Category } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { CategoryNav } from './category-nav';

export function SiteHeader({ categories }: { categories: Category[] }) {
  const today = new Intl.DateTimeFormat('gu-IN', { dateStyle: 'full', timeZone: 'Asia/Kolkata' }).format(new Date());
  return (
    <header className="border-b-4 border-primary bg-background">
      <div className="container flex items-center justify-between gap-4 py-4">
        <div className="min-w-0">
          <Link href="/" className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="block font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl">{siteConfig.name}</span>
            <span className="block text-sm text-muted-foreground">{siteConfig.tagline}</span>
          </Link>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <Button asChild size="sm">
            <Link href="/book">
              <Megaphone aria-hidden />
              <span>
                જાહેરાત બુક કરો<span className="sr-only" lang="en"> (Book an ad or coverage)</span>
              </span>
            </Link>
          </Button>
          {/* Date is rendered at build/revalidate time; suppress mismatch if a cached page crosses midnight. */}
          <p className="hidden text-xs text-muted-foreground sm:block" suppressHydrationWarning>
            {today}
          </p>
        </div>
      </div>
      <CategoryNav categories={categories} />
    </header>
  );
}
