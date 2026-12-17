'use client';

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container py-16">
      <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <AlertTriangle aria-hidden className="size-10 text-destructive" />
        <h1 className="text-xl font-bold">માફ કરશો, સમાચાર લોડ થઈ શક્યા નહીં</h1>
        <p className="text-muted-foreground" lang="en">
          We couldn&apos;t load this page. Please try again in a moment.
        </p>
        <Button onClick={reset}>ફરી પ્રયાસ કરો (Try again)</Button>
      </div>
    </div>
  );
}
