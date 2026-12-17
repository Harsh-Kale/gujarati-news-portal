import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { ApiError, getAvailability } from '@/lib/api';

const query = z.object({
  packageId: z.string().min(1).max(64),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export async function GET(req: NextRequest) {
  const parsed = query.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid packageId or date' }, { status: 400 });
  try {
    const slots = await getAvailability(parsed.data.packageId, parsed.data.date);
    return NextResponse.json({ slots }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[availability]', err);
    const status = err instanceof ApiError && err.status < 500 ? err.status : 502;
    return NextResponse.json({ error: 'Could not load availability' }, { status });
  }
}
