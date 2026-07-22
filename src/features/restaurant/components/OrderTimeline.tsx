import { Check } from 'lucide-react';
import type { RestaurantOrder } from '@/types/restaurant';
import { cn } from '@/lib/utils';

export function OrderTimeline({ timeline }: { timeline: RestaurantOrder['timeline'] }) {
  return (
    <ol className="space-y-4">
      {timeline.map((step, i) => (
        <li key={i} className="flex gap-3">
          <div
            className={cn(
              'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2',
              step.done
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : step.current
                  ? 'border-emerald-500 bg-emerald-600/20'
                  : 'border-subtle bg-surface',
            )}
          >
            {step.done && <Check className="h-3 w-3" />}
            {step.current && !step.done && (
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            )}
          </div>
          <div>
            <p
              className={cn(
                'text-sm',
                step.current ? 'font-semibold text-emerald-600' : 'text-primary',
                !step.done && !step.current && 'text-muted',
              )}
            >
              {step.label}
            </p>
            {step.time && <p className="text-xs text-muted">{step.time}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
