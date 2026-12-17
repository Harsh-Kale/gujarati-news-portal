import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import type { Category } from '@/lib/types';

export function SiteFooter({ categories }: { categories: Category[] }) {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="container grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold text-primary">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="ફૂટર વિભાગો">
          <h2 className="mb-3 text-sm font-semibold">વિભાગો</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link className="hover:text-primary hover:underline" href={`/category/${c.slug}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div lang="en">
          <h2 className="mb-3 text-sm font-semibold">Advertise with us</h2>
          <p className="text-sm text-muted-foreground">
            Display ads, sponsored stories, classifieds and event coverage.
          </p>
          <p className="mt-3 text-sm">
            <Link className="font-semibold text-primary hover:underline" href="/book">
              Start a booking →
            </Link>
          </p>
          <p className="mt-1 text-sm">
            <a className="hover:underline" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {siteConfig.nameEn}
      </div>
    </footer>
  );
}
