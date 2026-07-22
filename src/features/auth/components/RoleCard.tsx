import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RoleOption } from '../constants';

const borderColors: Record<RoleOption['color'], string> = {
  emerald: 'border-emerald-500 shadow-[0_0_30px_rgba(5,150,105,0.2)]',
  amber: 'border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.2)]',
  blue: 'border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.2)]',
  violet: 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.2)]',
};

interface RoleCardProps {
  option: RoleOption;
  selected: boolean;
  onSelect: () => void;
}

export function RoleCard({ option, selected, onSelect }: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'card-surface relative flex min-h-[180px] flex-col items-center justify-center gap-3 p-6 text-center transition-all duration-300',
        'hover:scale-[1.02] hover:bg-elevated',
        selected && `scale-[1.04] border-2 ${borderColors[option.color]}`,
      )}
    >
      {selected && (
        <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="h-3.5 w-3.5" />
        </span>
      )}
      <span className="text-5xl">{option.emoji}</span>
      <span className="font-display text-lg font-semibold text-primary">{option.title}</span>
      <span className="text-sm text-secondary">{option.description}</span>
    </button>
  );
}
