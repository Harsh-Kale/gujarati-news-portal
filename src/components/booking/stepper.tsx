import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Stepper({
  steps,
  current,
  onSelect,
}: {
  steps: ReadonlyArray<{ id: string; title: string }>;
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav aria-label="Booking progress">
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          const content = (
            <>
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold',
                  done && 'border-primary bg-primary text-primary-foreground',
                  active && 'border-primary text-primary',
                  !done && !active && 'border-border text-muted-foreground',
                )}
              >
                {done ? <Check aria-hidden className="size-4" /> : i + 1}
              </span>
              <span className={cn('text-left text-xs font-semibold sm:text-sm', !active && !done && 'text-muted-foreground')}>
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
                {done && <span className="sr-only"> (completed — go back to edit)</span>}
              </span>
            </>
          );
          return (
            <li key={s.id} aria-current={active ? 'step' : undefined} className={cn('border-t-4 pt-3', done || active ? 'border-primary' : 'border-border')}>
              {done ? (
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  className="flex min-h-11 w-full flex-col items-start gap-2 rounded-md hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center"
                >
                  {content}
                </button>
              ) : (
                <div className="flex min-h-11 flex-col items-start gap-2 sm:flex-row sm:items-center">{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
