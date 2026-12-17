'use client';

import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { BookingInput } from '@/lib/booking-schema';
import { a11yProps, FormField } from './form-field';

export function StepDetails() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<BookingInput>();
  const messageLength = (watch('message') ?? '').length;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <FormField id="name" label="Full name" required error={errors.name?.message}>
        <Input autoComplete="name" {...a11yProps('name', errors.name?.message)} {...register('name')} />
      </FormField>

      <FormField id="company" label="Business / organisation" error={errors.company?.message}>
        <Input autoComplete="organization" {...a11yProps('company', errors.company?.message)} {...register('company')} />
      </FormField>

      <FormField id="email" label="Email" required hint="We'll send your confirmation here." error={errors.email?.message}>
        <Input type="email" autoComplete="email" inputMode="email" spellCheck={false} {...a11yProps('email', errors.email?.message, 'hint')} {...register('email')} />
      </FormField>

      <FormField id="phone" label="Mobile number" required hint="10-digit Indian mobile, e.g. 98765 43210" error={errors.phone?.message}>
        <Input type="tel" autoComplete="tel" inputMode="tel" {...a11yProps('phone', errors.phone?.message, 'hint')} {...register('phone')} />
      </FormField>

      <FormField
        id="gstin"
        label="GSTIN"
        hint="Needed only if you want a GST invoice."
        error={errors.gstin?.message}
        className="sm:col-span-2"
      >
        <Input
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={15}
          className="uppercase sm:max-w-xs"
          {...a11yProps('gstin', errors.gstin?.message, 'hint')}
          {...register('gstin')}
        />
      </FormField>

      <FormField
        id="message"
        label="Tell us about your requirement"
        required
        hint="Ad size, language, event details, anything we should know."
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        <Textarea rows={5} maxLength={1000} {...a11yProps('message', errors.message?.message, 'hint')} {...register('message')} />
        <p className="-mt-1 text-right text-xs text-muted-foreground" aria-live="off">
          {messageLength}/1000
        </p>
      </FormField>
    </div>
  );
}
