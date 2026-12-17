import 'server-only';
import { REVALIDATE_SECONDS } from './config';
import { articles as mockArticles, categories as mockCategories, mockSlots, packages as mockPackages } from './mock-data';
import type { Article, BookingPackage, BookingResult, Category, Slot } from './types';
import type { BookingData } from './booking-schema';

const BASE = process.env.API_BASE_URL?.replace(/\/$/, '');
export const isMockMode = !BASE;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST';
  body?: unknown;
  /** Seconds to cache (ISR), or false for no caching. */
  revalidate?: number | false;
  tags?: string[];
};

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, revalidate = REVALIDATE_SECONDS, tags } = opts;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (process.env.API_KEY) headers.Authorization = `Bearer ${process.env.API_KEY}`;

  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
      ...(revalidate === false ? { cache: 'no-store' as const } : { next: { revalidate, tags } }),
    });
  } catch (err) {
    throw new ApiError(`Backend unreachable: ${(err as Error).message}`, 503);
  }

  const data = await res.json().catch(() => undefined);
  if (!res.ok) {
    const message = (data as { message?: string; error?: string } | undefined)?.message ?? res.statusText;
    throw new ApiError(message || `Request failed (${res.status})`, res.status, data);
  }
  return data as T;
}

/* ---------- News ---------- */

export async function getCategories(): Promise<Category[]> {
  if (isMockMode) return mockCategories;
  return request<Category[]>('/categories', { tags: ['categories'] });
}

export async function getCategory(slug: string): Promise<Category | null> {
  const all = await getCategories();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function getArticles(params: { category?: string; limit?: number } = {}): Promise<Article[]> {
  if (isMockMode) {
    const list = mockArticles
      .filter((a) => !params.category || a.category === params.category)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return params.limit ? list.slice(0, params.limit) : list;
  }
  const qs = new URLSearchParams();
  if (params.category) qs.set('category', params.category);
  if (params.limit) qs.set('limit', String(params.limit));
  const q = qs.toString();
  return request<Article[]>(`/articles${q ? `?${q}` : ''}`, { tags: ['articles'] });
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (isMockMode) return mockArticles.find((a) => a.slug === slug) ?? null;
  try {
    return await request<Article>(`/articles/${encodeURIComponent(slug)}`, { tags: ['articles', `article:${slug}`] });
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

/* ---------- Booking ---------- */

export async function getPackages(): Promise<BookingPackage[]> {
  if (isMockMode) return mockPackages;
  return request<BookingPackage[]>('/booking/packages', { tags: ['packages'] });
}

export async function getAvailability(packageId: string, date: string): Promise<Slot[]> {
  if (isMockMode) {
    await new Promise((r) => setTimeout(r, 500)); // make the loading state visible in demos
    return mockSlots(packageId, date);
  }
  const qs = new URLSearchParams({ packageId, date });
  return request<Slot[]>(`/booking/availability?${qs}`, { revalidate: false });
}

export async function createBooking(data: BookingData): Promise<BookingResult> {
  if (isMockMode) {
    const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 5).toUpperCase();
    return { reference: `SS-${data.date.replace(/-/g, '')}-${rand}`, emailSent: false };
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { website, ...payload } = data;
  return request<BookingResult>('/bookings', { method: 'POST', body: payload, revalidate: false });
}
