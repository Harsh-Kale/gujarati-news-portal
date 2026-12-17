import type { MetadataRoute } from 'next';
import { getArticles, getCategories } from '@/lib/api';
import { siteConfig } from '@/lib/config';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories] = await Promise.all([getArticles({ limit: 1000 }), getCategories()]);
  const base = siteConfig.url;
  const latest = articles[0]?.updatedAt ?? articles[0]?.publishedAt;

  return [
    { url: base, lastModified: latest, changeFrequency: 'hourly', priority: 1 },
    ...categories.map((c) => ({
      url: `${base}/category/${c.slug}`,
      lastModified: articles.find((a) => a.category === c.slug)?.publishedAt,
      changeFrequency: 'hourly' as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${base}/news/${a.slug}`,
      lastModified: a.updatedAt ?? a.publishedAt,
      changeFrequency: 'daily' as const,
      priority: 0.7,
    })),
    { url: `${base}/book`, changeFrequency: 'monthly', priority: 0.5 },
  ];
}
