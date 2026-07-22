import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  min: number;
  step?: number;
  onChange: (value: number) => void;
}

export function QuantitySelector({ value, min, step = 1, onChange }: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center gap-3 rounded-xl border border-subtle bg-surface px-2 py-1">
      <button
        type="button"
        className="rounded-lg p-2 hover:bg-elevated"
        onClick={() => onChange(Math.max(min, value - step))}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-[3rem] text-center font-mono text-lg font-semibold">{value}</span>
      <button
        type="button"
        className="rounded-lg p-2 hover:bg-elevated"
        onClick={() => onChange(value + step)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
