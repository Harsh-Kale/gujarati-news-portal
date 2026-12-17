import { NextResponse, type NextRequest } from 'next/server';
import { ApiError, createBooking, getAvailability, getPackages } from '@/lib/api';
import { bookingSchema, editionLabel } from '@/lib/booking-schema';
import { sendConfirmationEmail, type EmailStatus } from '@/lib/email';

export async function POST(req: NextRequest) {
  const json = await req.json().catch(() => null);
  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please fix the highlighted fields', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data;

  try {
    // Re-check the package and slot server-side so stale or tampered requests are rejected.
    const [packages, slots] = await Promise.all([getPackages(), getAvailability(data.packageId, data.date)]);
    const pkg = packages.find((p) => p.id === data.packageId);
    if (!pkg) {
      return NextResponse.json({ error: 'That service is no longer offered', fieldErrors: { packageId: ['Choose another service'] } }, { status: 422 });
    }
    const slot = slots.find((s) => s.id === data.slotId);
    if (!slot || !slot.available) {
      return NextResponse.json(
        { error: 'That time slot was just taken', fieldErrors: { slotId: ['This slot is no longer available — please pick another'] } },
        { status: 409 },
      );
    }

    const result = await createBooking(data);

    // Confirmation email trigger: skip if the backend already sent it.
    let emailStatus: EmailStatus = 'sent_by_backend';
    if (!result.emailSent) {
      emailStatus = await sendConfirmationEmail({
        to: data.email,
        name: data.name,
        reference: result.reference,
        packageName: pkg.name,
        priceFrom: pkg.priceFrom,
        edition: editionLabel(data.edition),
        date: data.date,
        slotLabel: slot.label,
      });
    }

    return NextResponse.json({ reference: result.reference, emailStatus }, { status: 201 });
  } catch (err) {
    console.error('[bookings]', err);
    if (err instanceof ApiError && err.status === 409) {
      return NextResponse.json(
        { error: 'That time slot was just taken', fieldErrors: { slotId: ['This slot is no longer available — please pick another'] } },
        { status: 409 },
      );
    }
    if (err instanceof ApiError && err.status === 422) {
      const body = err.body as { fieldErrors?: Record<string, string[]> } | undefined;
      return NextResponse.json({ error: err.message, fieldErrors: body?.fieldErrors }, { status: 422 });
    }
    return NextResponse.json({ error: 'Our booking system is temporarily unavailable. Please try again.' }, { status: 502 });
  }
}
