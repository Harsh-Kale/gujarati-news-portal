'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { Category } from '@/lib/types';

export function CategoryNav({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const items = [{ href: '/', label: 'મુખ્ય' }, ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name }))];
  return (
    <nav aria-label="વિભાગો (Sections)" className="border-t border-border bg-card">
      <ul className="container flex gap-1 overflow-x-auto py-1 [scrollbar-width:thin]">
        {items.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-md px-3 text-[15px] font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active && 'text-primary underline decoration-2 underline-offset-8',
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
