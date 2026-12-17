'use client';

import { useFormContext } from 'react-hook-form';
import { CalendarX2, Loader2, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { EDITIONS, MAX_ADVANCE_DAYS, type BookingInput } from '@/lib/booking-schema';
import type { BookingPackage } from '@/lib/types';
import { cn, formatINR } from '@/lib/utils';
import { a11yProps, FieldError, FormField } from './form-field';
import type { AvailabilityState } from './use-availability';

const radioCard =
  'relative flex cursor-pointer gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring';
const radioInput = 'mt-1 size-4 shrink-0 accent-[hsl(var(--primary))]';

export function StepService({
  packages,
  availability,
  dateBounds,
}: {
  packages: BookingPackage[];
  availability: AvailabilityState & { retry: () => void };
  dateBounds: { min: string; max: string } | null;
}) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<BookingInput>();
  const [packageId, date] = watch(['packageId', 'date']);
  const clearSlot = () => setValue('slotId', '');

  return (
    <div className="flex flex-col gap-8">
      <fieldset aria-describedby={errors.packageId ? 'packageId-error' : undefined}>
        <legend className="mb-3 text-sm font-semibold">
          What would you like to book?<span aria-hidden className="ml-0.5 text-destructive">*</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {packages.map((p) => (
            <label key={p.id} className={radioCard}>
              <input
                type="radio"
                value={p.id}
                className={radioInput}
                aria-invalid={errors.packageId ? true : undefined}
                {...register('packageId', { onChange: clearSlot })}
              />
              <span className="flex flex-col gap-1">
                <span className="font-semibold">
                  {p.name} <span lang="gu" className="font-normal text-muted-foreground">· {p.nameGu}</span>
                </span>
                <span className="text-sm text-muted-foreground">{p.description}</span>
                <span className="text-sm font-semibold text-primary">
                  {p.priceFrom > 0 ? `From ${formatINR(p.priceFrom)} ${p.unit}` : 'Free enquiry'}
                </span>
              </span>
            </label>
          ))}
        </div>
        <div className="mt-2">
          <FieldError id="packageId" message={errors.packageId?.message} />
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="edition" label="Edition / region" required error={errors.edition?.message}>
          <Select defaultValue="" {...a11yProps('edition', errors.edition?.message)} {...register('edition')}>
            <option value="" disabled>
              Select an edition
            </option>
            {EDITIONS.map((e) => (
              <option key={e.value} value={e.value}>
                {e.label}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          id="date"
          label="Preferred date"
          required
          hint={`From tomorrow, up to ${MAX_ADVANCE_DAYS} days ahead. Closed on Sundays.`}
          error={errors.date?.message}
        >
          <Input
            type="date"
            min={dateBounds?.min}
            max={dateBounds?.max}
            {...a11yProps('date', errors.date?.message, 'hint')}
            {...register('date', { onChange: clearSlot })}
          />
        </FormField>
      </div>

      <fieldset aria-describedby={errors.slotId ? 'slotId-error' : 'slot-status'} aria-busy={availability.status === 'loading'}>
        <legend className="mb-3 text-sm font-semibold">
          Time slot<span aria-hidden className="ml-0.5 text-destructive">*</span>
        </legend>
        <div id="slot-status" aria-live="polite">
          {availability.status === 'idle' && (
            <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
              Choose a service and a date to see open slots.
            </p>
          )}
          {availability.status === 'loading' && (
            <p className="flex items-center gap-2 rounded-lg border border-border p-4 text-sm text-muted-foreground">
              <Loader2 aria-hidden className="size-4 animate-spin" /> Checking availability…
            </p>
          )}
          {availability.status === 'error' && (
            <Alert variant="destructive">
              <AlertTitle>Couldn&apos;t load time slots</AlertTitle>
              <AlertDescription className="flex flex-wrap items-center gap-3">
                <span>Check your connection and try again.</span>
                <Button type="button" variant="outline" size="sm" onClick={availability.retry}>
                  <RefreshCw aria-hidden /> Retry
                </Button>
              </AlertDescription>
            </Alert>
          )}
          {availability.status === 'success' && availability.slots.length === 0 && (
            <p className="flex items-center gap-2 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
              <CalendarX2 aria-hidden className="size-4" /> No slots on this date. Please pick another day.
            </p>
          )}
          {availability.status === 'success' && availability.slots.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {availability.slots.map((s) => (
                <label key={s.id} className={cn(radioCard, !s.available && 'cursor-not-allowed opacity-60 hover:border-border')}>
                  <input type="radio" value={s.id} disabled={!s.available} className={radioInput} {...register('slotId')} />
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{s.label}</span>
                    <span className="text-xs text-muted-foreground">{s.available ? 'Available' : 'Fully booked'}</span>
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
        <div className="mt-2">
          <FieldError id="slotId" message={errors.slotId?.message} />
        </div>
      </fieldset>
    </div>
  );
}
