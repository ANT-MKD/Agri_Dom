import { AreaChart, BarChart3, LineChart, Layers } from 'lucide-react';
import type { ChartType } from './ModernChart';
import { cn } from '@/lib/utils';

const OPTIONS: { id: ChartType; label: string; icon: typeof AreaChart }[] = [
  { id: 'area', label: 'Aire', icon: AreaChart },
  { id: 'line', label: 'Ligne', icon: LineChart },
  { id: 'bar', label: 'Barres', icon: BarChart3 },
  { id: 'composed', label: 'Mixte', icon: Layers },
];

interface ChartTypeSelectorProps {
  value: ChartType;
  onChange: (type: ChartType) => void;
  allowed?: ChartType[];
  className?: string;
}

export function ChartTypeSelector({
  value,
  onChange,
  allowed = ['area', 'line', 'bar', 'composed'],
  className,
}: ChartTypeSelectorProps) {
  const options = OPTIONS.filter((o) => allowed.includes(o.id));

  return (
    <div
      className={cn(
        'inline-flex gap-0.5 rounded-xl border border-subtle bg-surface p-1',
        className,
      )}
      role="group"
      aria-label="Type de graphique"
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          title={opt.label}
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all',
            value === opt.id
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-muted hover:bg-elevated hover:text-primary',
          )}
        >
          <opt.icon className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
