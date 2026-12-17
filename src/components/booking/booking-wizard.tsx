'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Loader2, Send } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { bookingSchema, MAX_ADVANCE_DAYS, STEPS, type BookingInput } from '@/lib/booking-schema';
import type { BookingPackage } from '@/lib/types';
import { addDays, todayIST } from '@/lib/utils';
import { StepDetails } from './step-details';
import { StepReview } from './step-review';
import { StepService } from './step-service';
import { Stepper } from './stepper';
import { useAvailability } from './use-availability';

const LAST = STEPS.length - 1;

export function BookingWizard({ packages }: { packages: BookingPackage[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [dateBounds, setDateBounds] = useState<{ min: string; max: string } | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const methods = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: {
      packageId: '',
      date: '',
      slotId: '',
      name: '',
      email: '',
      phone: '',
      company: '',
      gstin: '',
      message: '',
      consent: false,
      website: '',
    },
  });
  const {
    watch,
    trigger,
    setError,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const [packageId, date] = watch(['packageId', 'date']);
  const availability = useAvailability(packageId, date);

  // Computed after mount: the page is statically generated, so "today" must come from the visitor's clock.
  useEffect(() => {
    const today = todayIST();
    setDateBounds({ min: addDays(today, 1), max: addDays(today, MAX_ADVANCE_DAYS) });
  }, []);

  // Move focus to the step heading so screen-reader and keyboard users land at the top of the new step.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const goTo = (i: number) => {
    setSubmitError(null);
    setStep(i);
  };

  const next = async () => {
    const ok = await trigger([...STEPS[step].fields], { shouldFocus: true });
    if (!ok) return;
    if (step === 0) {
      const slot = availability.slots.find((s) => s.id === methods.getValues('slotId'));
      if (availability.status !== 'success' || !slot?.available) {
        setError('slotId', { message: 'Choose an available time slot' }, { shouldFocus: true });
        return;
      }
    }
    goTo(Math.min(step + 1, LAST));
  };

  const onSubmit = async (values: BookingInput) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const body = (await res.json().catch(() => null)) as
        | { reference?: string; emailStatus?: string; error?: string; fieldErrors?: Record<string, string[] | undefined> }
        | null;

      if (res.ok && body?.reference) {
        const qs = new URLSearchParams({ ref: body.reference, email: body.emailStatus ?? 'sent' });
        router.push(`/book/confirmation?${qs}`);
        return;
      }

      const fieldErrors = Object.entries(body?.fieldErrors ?? {}).filter(([, msgs]) => msgs?.length);
      if (fieldErrors.length) {
        for (const [field, msgs] of fieldErrors) setError(field as Path<BookingInput>, { message: msgs![0] });
        const firstStep = STEPS.findIndex((s) => (s.fields as readonly string[]).some((f) => fieldErrors.some(([k]) => k === f)));
        if (firstStep >= 0 && firstStep !== step) goTo(firstStep);
        if (fieldErrors.some(([k]) => k === 'slotId')) availability.retry();
        setSubmitError(body?.error ?? 'Please fix the highlighted fields.');
        return;
      }
      setSubmitError(body?.error ?? 'Something went wrong. Please try again.');
    } catch {
      setSubmitError('You appear to be offline. Check your connection and try again.');
    }
  };

  const current = STEPS[step];

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        aria-labelledby="step-heading"
        onSubmit={(e) => {
          e.preventDefault();
          if (step === LAST) void handleSubmit(onSubmit)(e);
          else void next();
        }}
      >
        <Card>
          <CardHeader className="gap-5">
            <Stepper steps={STEPS} current={step} onSelect={goTo} />
            <div>
              <p className="text-sm text-muted-foreground">
                Step {step + 1} of {STEPS.length}
              </p>
              <h2 id="step-heading" ref={headingRef} tabIndex={-1} className="text-xl font-bold focus:outline-none">
                {current.title}
              </h2>
            </div>
          </CardHeader>

          <CardContent>
            {step === 0 && <StepService packages={packages} availability={availability} dateBounds={dateBounds} />}
            {step === 1 && <StepDetails />}
            {step === 2 && <StepReview packages={packages} slots={availability.slots} onEdit={goTo} />}

            {/* Honeypot for bots: hidden from people and assistive tech. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input type="text" tabIndex={-1} autoComplete="off" {...methods.register('website')} />
              </label>
            </div>

            {submitError && (
              <Alert variant="destructive" role="alert" className="mt-6">
                <AlertTitle>We couldn&apos;t submit your booking</AlertTitle>
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            )}
          </CardContent>

          <CardFooter className="justify-between gap-3 border-t border-border pt-5 sm:pt-6">
            <Button type="button" variant="outline" onClick={() => goTo(step - 1)} disabled={step === 0 || isSubmitting} className={step === 0 ? 'invisible' : undefined}>
              <ArrowLeft aria-hidden /> Back
            </Button>
            {step < LAST ? (
              <Button type="submit">
                Continue <ArrowRight aria-hidden />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting} aria-disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send aria-hidden /> Confirm booking
                  </>
                )}
              </Button>
            )}
          </CardFooter>
        </Card>
        <p className="mt-3 text-xs text-muted-foreground">
          Fields marked <span aria-hidden className="text-destructive">*</span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>
      </form>
    </FormProvider>
  );
}
