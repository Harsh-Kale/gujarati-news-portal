'use client';

import { useEffect, useState } from 'react';
import type { Slot } from '@/lib/types';

export type AvailabilityState =
  | { status: 'idle'; slots: Slot[] }
  | { status: 'loading'; slots: Slot[] }
  | { status: 'error'; slots: Slot[] }
  | { status: 'success'; slots: Slot[] };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function useAvailability(packageId: string | undefined, date: string | undefined) {
  const [state, setState] = useState<AvailabilityState>({ status: 'idle', slots: [] });
  const [attempt, setAttempt] = useState(0);
  const ready = Boolean(packageId && date && DATE_RE.test(date));

  useEffect(() => {
    if (!ready) {
      setState({ status: 'idle', slots: [] });
      return;
    }
    const ctrl = new AbortController();
    setState({ status: 'loading', slots: [] });
    fetch(`/api/availability?${new URLSearchParams({ packageId: packageId!, date: date! })}`, { signal: ctrl.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as { slots: Slot[] };
      })
      .then((data) => setState({ status: 'success', slots: data.slots ?? [] }))
      .catch(() => {
        if (!ctrl.signal.aborted) setState({ status: 'error', slots: [] });
      });
    return () => ctrl.abort();
  }, [ready, packageId, date, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
