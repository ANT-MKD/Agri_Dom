import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex min-h-[88px] w-full rounded-[10px] border border-[var(--border-default)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-primary',
        'placeholder:text-muted focus:border-emerald-600/60 focus:outline-none focus:ring-[3px] focus:ring-emerald-600/15',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';
