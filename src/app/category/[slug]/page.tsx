import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { EmptyState } from '@/components/empty-state';
import { JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';
import { getArticles, getCategories, getCategory } from '@/lib/api';
import { siteConfig } from '@/lib/config';

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return { title: 'વિભાગ મળ્યો નથી', robots: { index: false } };
  const title = `${category.name} સમાચાર`;
  const description = `${category.name} (${category.nameEn}) ના તાજા ગુજરાતી સમાચાર — ${siteConfig.name}.`;
  return {
    title,
    description,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { url: `/category/${category.slug}`, title, description },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const articles = await getArticles({ category: slug, limit: 30 });

  return (
    <div className="container py-8">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${category.name} સમાચાર`,
          url: `${siteConfig.url}/category/${category.slug}`,
          inLanguage: 'gu-IN',
        }}
      />
      <header className="mb-8 border-b-2 border-foreground pb-3">
        <h1 className="font-serif text-3xl font-bold">{category.name}</h1>
        <p className="text-sm text-muted-foreground" lang="en">{category.nameEn}</p>
      </header>

      {articles.length === 0 ? (
        <EmptyState
          title="આ વિભાગમાં હજુ કોઈ સમાચાર નથી"
          description={<span lang="en">No stories in {category.nameEn} yet. Check back soon.</span>}
          action={
            <Button asChild variant="outline">
              <Link href="/">મુખ્ય સમાચાર જુઓ</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} category={category} headingLevel="h2" />
          ))}
        </div>
      )}
    </div>
  );
}
