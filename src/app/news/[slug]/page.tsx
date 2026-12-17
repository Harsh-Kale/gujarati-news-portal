import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/article-card';
import { JsonLd } from '@/components/json-ld';
import { getArticle, getArticles, getCategory } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import { formatDateTimeGu } from '@/lib/utils';

export const revalidate = 300;
// Slugs not generated at build time are rendered on first request, then cached (ISR).
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles({ limit: 100 });
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: 'સમાચાર મળ્યા નથી', robots: { index: false } };
  const url = `/news/${article.slug}`;
  return {
    title: article.title,
    description: article.summary,
    keywords: article.tags,
    authors: [{ name: article.author }],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      section: article.category,
      tags: article.tags,
      ...(article.imageUrl && { images: [{ url: article.imageUrl, alt: article.imageAlt ?? article.title }] }),
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.summary },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [category, related] = await Promise.all([
    getCategory(article.category),
    getArticles({ category: article.category, limit: 4 }),
  ]);
  const more = related.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.summary,
    inLanguage: 'gu-IN',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: [{ '@type': 'Person', name: article.author }],
    publisher: { '@type': 'NewsMediaOrganization', name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: `${siteConfig.url}/news/${article.slug}`,
    articleSection: category?.name,
    keywords: article.tags?.join(', '),
    ...(article.imageUrl && { image: [article.imageUrl] }),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'મુખ્ય', item: siteConfig.url },
      ...(category
        ? [{ '@type': 'ListItem', position: 2, name: category.name, item: `${siteConfig.url}/category/${category.slug}` }]
        : []),
      { '@type': 'ListItem', position: category ? 3 : 2, name: article.title },
    ],
  };

  return (
    <div className="container py-8">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbLd} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">મુખ્ય</Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/category/${category.slug}`} className="hover:text-primary hover:underline">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        <header className="border-b border-border pb-6">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">{article.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{article.summary}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{article.author}</span>
            {' · '}
            <time dateTime={article.publishedAt}>{formatDateTimeGu(article.publishedAt)}</time>
            {article.updatedAt && (
              <>
                {' · અપડેટ: '}
                <time dateTime={article.updatedAt}>{formatDateTimeGu(article.updatedAt)}</time>
              </>
            )}
          </p>
        </header>

        {article.imageUrl && (
          <figure className="mt-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-muted">
              <Image src={article.imageUrl} alt={article.imageAlt ?? ''} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
            </div>
            {article.imageAlt && <figcaption className="mt-2 text-sm text-muted-foreground">{article.imageAlt}</figcaption>}
          </figure>
        )}

        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {article.tags && article.tags.length > 0 && (
          <ul aria-label="ટૅગ્સ" className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <li key={t} className="rounded-full border border-border px-3 py-1 text-sm">#{t}</li>
            ))}
          </ul>
        )}
      </article>

      {more.length > 0 && (
        <section aria-labelledby="related" className="mx-auto mt-14 max-w-5xl">
          <h2 id="related" className="mb-5 border-b-2 border-foreground pb-2 font-serif text-2xl font-bold">
            સંબંધિત સમાચાર
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} category={category ?? undefined} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
