'use client';

import { useFormContext } from 'react-hook-form';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { editionLabel, type BookingInput } from '@/lib/booking-schema';
import type { BookingPackage, Slot } from '@/lib/types';
import { formatDateEn, formatINR } from '@/lib/utils';
import { a11yProps, FieldError } from './form-field';

export function StepReview({
  packages,
  slots,
  onEdit,
}: {
  packages: BookingPackage[];
  slots: Slot[];
  onEdit: (step: number) => void;
}) {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<BookingInput>();
  const v = getValues();
  const pkg = packages.find((p) => p.id === v.packageId);
  const slot = slots.find((s) => s.id === v.slotId);

  const sections = [
    {
      title: 'Service & schedule',
      step: 0,
      rows: [
        ['Service', pkg ? `${pkg.name}${pkg.priceFrom > 0 ? ` — from ${formatINR(pkg.priceFrom)} ${pkg.unit}` : ''}` : '—'],
        ['Edition', v.edition ? editionLabel(v.edition) : '—'],
        ['Date', v.date ? formatDateEn(v.date) : '—'],
        ['Time slot', slot?.label ?? v.slotId ?? '—'],
      ],
    },
    {
      title: 'Your details',
      step: 1,
      rows: [
        ['Name', v.name],
        ['Business', v.company || '—'],
        ['Email', v.email],
        ['Mobile', v.phone],
        ['GSTIN', v.gstin ? v.gstin.toUpperCase() : '—'],
        ['Requirement', v.message],
      ],
    },
  ] as const;

  return (
    <div className="flex flex-col gap-6">
      {sections.map((s) => (
        <section key={s.title} aria-labelledby={`review-${s.step}`} className="rounded-lg border border-border">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <h3 id={`review-${s.step}`} className="font-semibold">
              {s.title}
            </h3>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(s.step)}>
              <Pencil aria-hidden /> Edit<span className="sr-only"> {s.title.toLowerCase()}</span>
            </Button>
          </div>
          <dl className="divide-y divide-border">
            {s.rows.map(([k, val]) => (
              <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="whitespace-pre-line break-words text-sm font-medium sm:col-span-2">{val}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-[hsl(var(--primary))]"
            {...a11yProps('consent', errors.consent?.message)}
            {...register('consent')}
          />
          <label htmlFor="consent" className="text-sm">
            I confirm these details are correct and agree to be contacted by email and phone about this request.
            <span aria-hidden className="ml-0.5 text-destructive">*</span>
          </label>
        </div>
        <FieldError id="consent" message={errors.consent?.message} />
      </div>
    </div>
  );
}
