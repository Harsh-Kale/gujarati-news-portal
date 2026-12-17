import type { Metadata } from 'next';
import { BookingWizard } from '@/components/booking/booking-wizard';
import { EmptyState } from '@/components/empty-state';
import { getPackages } from '@/lib/api';
import { siteConfig } from '@/lib/config';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'જાહેરાત અને કવરેજ બુકિંગ',
  description: `Book a display ad, sponsored story, classified listing or event coverage with ${siteConfig.nameEn} in three quick steps.`,
  alternates: { canonical: '/book' },
  openGraph: { url: '/book', title: `Advertise with ${siteConfig.nameEn}` },
};

export default async function BookPage() {
  const packages = await getPackages();
  return (
    <div className="container py-8">
      <header className="mx-auto mb-8 max-w-3xl">
        <h1 className="font-serif text-3xl font-bold">જાહેરાત અને કવરેજ બુકિંગ</h1>
        <p className="mt-2 text-muted-foreground" lang="en">
          Book an ad slot or request event coverage in three steps. We confirm every request within one working day.
        </p>
      </header>
      <div className="mx-auto max-w-3xl" lang="en">
        {packages.length === 0 ? (
          <EmptyState
            title="Online booking is paused"
            description={
              <>
                No services are open for booking right now. Write to{' '}
                <a className="font-semibold text-primary underline" href={`mailto:${siteConfig.contactEmail}`}>
                  {siteConfig.contactEmail}
                </a>{' '}
                and our team will help.
              </>
            }
          />
        ) : (
          <BookingWizard packages={packages} />
        )}
      </div>
    </div>
  );
}
