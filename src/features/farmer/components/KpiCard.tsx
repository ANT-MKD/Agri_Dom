import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Sparkline } from './Sparkline';

interface KpiCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  iconClassName?: string;
  className?: string;
  sparklineData?: number[];
  sparklineColor?: string;
  footer?: ReactNode;
}

export function KpiCard({
  label,
  value,
  subValue,
  trend,
  trendUp = true,
  icon: Icon,
  iconClassName = 'text-emerald-500',
  className,
  sparklineData,
  sparklineColor,
  footer,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        'card-surface flex flex-col p-7 transition-shadow hover:shadow-[0_0_40px_var(--emerald-glow)]',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
        <Icon className={cn('h-5 w-5', iconClassName)} />
      </div>
      <p className="mt-3 font-mono text-3xl font-semibold text-primary">{value}</p>
      {subValue && <p className="mt-1 text-sm text-muted">{subValue}</p>}
      {trend && (
        <span
          className={cn(
            'mt-2 inline-flex w-fit rounded-full px-2 py-0.5 text-xs font-medium',
            trendUp
              ? 'bg-emerald-600/15 text-emerald-600 dark:text-emerald-400'
              : 'bg-red-500/15 text-red-500',
          )}
        >
          {trend}
        </span>
      )}
      {sparklineData && sparklineData.length > 0 && (
        <Sparkline data={sparklineData} color={sparklineColor} />
      )}
      {footer}
    </div>
  );
}
