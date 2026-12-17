import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Booking received',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ ref?: string; email?: string }> };

const EMAIL_COPY: Record<string, string> = {
  sent: 'A confirmation email is on its way to the address you gave us.',
  sent_by_backend: 'A confirmation email is on its way to the address you gave us.',
  skipped: 'Email delivery is not configured on this preview, so no email was sent.',
  failed: "We couldn't send the confirmation email, but your request is saved. Keep the reference below.",
};

export default async function ConfirmationPage({ searchParams }: Props) {
  const { ref, email } = await searchParams;
  if (!ref || !/^[A-Za-z0-9-]{4,40}$/.test(ref)) redirect('/book');

  return (
    <div className="container py-12" lang="en">
      <Card className="mx-auto max-w-xl text-center">
        <CardHeader className="items-center">
          <CheckCircle2 aria-hidden className="size-12 text-success" />
          <h1 className="font-serif text-2xl font-bold" lang="gu">આભાર! તમારી વિનંતી મળી ગઈ છે</h1>
          <p className="text-muted-foreground">Thank you — your booking request has been received.</p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-md border border-dashed border-border bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">Your reference</p>
            <p className="font-mono text-2xl font-bold tracking-wider">{ref}</p>
          </div>
          <p role="status">{EMAIL_COPY[email ?? 'sent'] ?? EMAIL_COPY.sent}</p>
          <p className="text-sm text-muted-foreground">
            Our ads team will confirm availability and pricing within one working day. Questions? Write to{' '}
            <a className="font-semibold text-primary underline" href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(ref)}`}>
              {siteConfig.contactEmail}
            </a>
            .
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">Back to news</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/book">Make another booking</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
