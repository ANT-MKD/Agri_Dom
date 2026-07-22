import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-[10px] border border-[var(--border-default)] bg-[rgba(255,255,255,0.03)] px-4 text-sm text-primary',
        'focus:border-emerald-600/60 focus:outline-none focus:ring-[3px] focus:ring-emerald-600/15',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  ),
);
Select.displayName = 'Select';
