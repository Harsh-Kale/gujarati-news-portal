import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const IST = 'Asia/Kolkata';

/** Today's date in India as YYYY-MM-DD. */
export function todayIST(now: Date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: IST }).format(now);
}

/** Adds whole days to a YYYY-MM-DD string. */
export function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatDateGu(iso: string) {
  return new Intl.DateTimeFormat('gu-IN', { dateStyle: 'long', timeZone: IST }).format(new Date(iso));
}

export function formatDateTimeGu(iso: string) {
  return new Intl.DateTimeFormat('gu-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: IST }).format(
    new Date(iso),
  );
}

export function formatDateEn(isoDate: string) {
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'full', timeZone: 'UTC' }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}
