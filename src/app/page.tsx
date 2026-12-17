import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { EmptyState } from '@/components/empty-state';
import { JsonLd } from '@/components/json-ld';
import { getArticles, getCategories } from '@/lib/api';
import { siteConfig } from '@/lib/config';

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
};

export default async function HomePage() {
  const [articles, categories] = await Promise.all([getArticles({ limit: 30 }), getCategories()]);
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': `${siteConfig.url}/#org`,
        name: siteConfig.name,
        alternateName: siteConfig.nameEn,
        url: siteConfig.url,
        email: siteConfig.contactEmail,
      },
      {
        '@type': 'WebSite',
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: 'gu-IN',
        publisher: { '@id': `${siteConfig.url}/#org` },
      },
    ],
  };

  if (articles.length === 0) {
    return (
      <div className="container py-10">
        <h1 className="sr-only">{siteConfig.name}</h1>
        <EmptyState title="હાલમાં કોઈ સમાચાર ઉપલબ્ધ નથી" description="થોડી વાર પછી ફરી તપાસો. (No stories yet — please check back soon.)" />
      </div>
    );
  }

  const [lead, ...rest] = articles;
  const secondary = rest.slice(0, 4);
  const sections = categories
    .map((c) => ({ category: c, items: articles.filter((a) => a.category === c.slug).slice(0, 3) }))
    .filter((s) => s.items.length > 0);

  return (
    <div className="container py-8">
      <JsonLd data={jsonLd} />
      <h1 className="sr-only">{siteConfig.name} — {siteConfig.tagline}</h1>

      <section aria-labelledby="top-stories" className="grid gap-8 lg:grid-cols-3">
        <h2 id="top-stories" className="sr-only">મુખ્ય સમાચાર</h2>
        <div className="lg:col-span-2">
          <ArticleCard article={lead} category={catBySlug.get(lead.category)} variant="lead" />
        </div>
        <div className="flex flex-col gap-4 lg:border-l lg:border-border lg:pl-8">
          <h2 className="font-serif text-xl font-bold text-primary">તાજા સમાચાર</h2>
          {secondary.map((a) => (
            <ArticleCard key={a.slug} article={a} category={catBySlug.get(a.category)} variant="compact" />
          ))}
        </div>
      </section>

      {sections.map(({ category, items }) => (
        <section key={category.slug} aria-labelledby={`sec-${category.slug}`} className="mt-12">
          <div className="mb-5 flex items-baseline justify-between border-b-2 border-foreground pb-2">
            <h2 id={`sec-${category.slug}`} className="font-serif text-2xl font-bold">
              {category.name}
            </h2>
            <Link href={`/category/${category.slug}`} className="text-sm font-semibold text-primary hover:underline">
              વધુ વાંચો<span className="sr-only"> — {category.name}</span> →
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <ArticleCard key={a.slug} article={a} category={category} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
