import { z } from 'zod';
import { addDays, todayIST } from './utils';

export const EDITIONS = [
  { value: 'all-gujarat', label: 'All Gujarat' },
  { value: 'ahmedabad', label: 'Ahmedabad' },
  { value: 'surat', label: 'Surat' },
  { value: 'vadodara', label: 'Vadodara' },
  { value: 'rajkot', label: 'Rajkot' },
] as const;

type EditionValue = (typeof EDITIONS)[number]['value'];
const EDITION_VALUES = EDITIONS.map((e) => e.value) as [EditionValue, ...EditionValue[]];

export const MAX_ADVANCE_DAYS = 90;
export const PHONE_RE = /^(?:\+91[\s-]?|0)?[6-9]\d{9}$/;
export const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const bookingSchema = z.object({
  // Step 1 — service & schedule
  packageId: z.string({ required_error: 'Choose a service' }).min(1, 'Choose a service'),
  edition: z.enum(EDITION_VALUES, { errorMap: () => ({ message: 'Choose an edition' }) }),
  date: z
    .string()
    .regex(DATE_RE, 'Pick a date')
    .refine((v) => v > todayIST(), 'Bookings open from tomorrow onwards')
    .refine((v) => v <= addDays(todayIST(), MAX_ADVANCE_DAYS), `Pick a date within ${MAX_ADVANCE_DAYS} days`),
  slotId: z.string({ required_error: 'Choose a time slot' }).min(1, 'Choose a time slot'),

  // Step 2 — contact details
  name: z.string().trim().min(2, 'Enter your full name').max(80, 'Name is too long'),
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .refine((v) => PHONE_RE.test(v), 'Enter a valid 10-digit Indian mobile number'),
  company: z.string().trim().max(120, 'Keep this under 120 characters'),
  gstin: z
    .string()
    .trim()
    .toUpperCase()
    .refine((v) => v === '' || GSTIN_RE.test(v), 'Enter a valid 15-character GSTIN, or leave it blank'),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little more (at least 10 characters)')
    .max(1000, 'Keep this under 1000 characters'),

  // Step 3 — review & consent
  consent: z.boolean().refine((v) => v === true, 'Please confirm so we can contact you'),

  // Honeypot: real users never see or fill this.
  website: z.string().max(0).optional(),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingData = z.output<typeof bookingSchema>;

export const STEPS = [
  { id: 'service', title: 'Service & schedule', fields: ['packageId', 'edition', 'date', 'slotId'] },
  { id: 'details', title: 'Your details', fields: ['name', 'email', 'phone', 'company', 'gstin', 'message'] },
  { id: 'review', title: 'Review & confirm', fields: ['consent'] },
] as const satisfies ReadonlyArray<{ id: string; title: string; fields: ReadonlyArray<keyof BookingInput> }>;

export function editionLabel(value: string) {
  return EDITIONS.find((e) => e.value === value)?.label ?? value;
}
