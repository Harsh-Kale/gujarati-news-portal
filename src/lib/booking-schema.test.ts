import { describe, expect, it } from 'vitest';
import { bookingSchema } from './booking-schema';
import { addDays, todayIST } from './utils';

const valid = {
  packageId: 'display-ad',
  edition: 'ahmedabad',
  date: addDays(todayIST(), 3),
  slotId: 'am',
  name: 'Test User',
  email: 'Test@Example.com',
  phone: '+91 98765 43210',
  company: '',
  gstin: '',
  message: 'Quarter-page ad for a store opening.',
  consent: true,
  website: '',
};

describe('bookingSchema', () => {
  it('accepts a valid booking and normalises fields', () => {
    const r = bookingSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.email).toBe('test@example.com');
      expect(r.data.phone).toBe('+919876543210');
    }
  });

  it('rejects today and past dates', () => {
    expect(bookingSchema.safeParse({ ...valid, date: todayIST() }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, date: '2020-01-01' }).success).toBe(false);
  });

  it('rejects dates beyond the booking window', () => {
    expect(bookingSchema.safeParse({ ...valid, date: addDays(todayIST(), 120) }).success).toBe(false);
  });

  it('validates Indian mobile numbers', () => {
    expect(bookingSchema.safeParse({ ...valid, phone: '12345' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, phone: '5876543210' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, phone: '9876543210' }).success).toBe(true);
  });

  it('allows blank GSTIN but validates a filled one', () => {
    expect(bookingSchema.safeParse({ ...valid, gstin: '24AAACB1234C1Z5' }).success).toBe(true);
    expect(bookingSchema.safeParse({ ...valid, gstin: 'NOTAGSTIN' }).success).toBe(false);
  });

  it('requires consent and an empty honeypot', () => {
    expect(bookingSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, website: 'spam' }).success).toBe(false);
  });
});
