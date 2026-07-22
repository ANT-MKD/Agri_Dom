import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type = 'text', ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-[10px] border bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-primary transition-colors',
        'placeholder:text-muted focus:border-emerald-600/60 focus:outline-none focus:ring-[3px] focus:ring-emerald-600/15',
        'border-[var(--border-default)]',
        error && 'border-red-500/60 focus:border-red-500/60 focus:ring-red-500/15',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
