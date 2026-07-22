import { cn } from '@/lib/utils';
import { getPasswordStrength, type PasswordStrength } from '../utils';

const labels: Record<PasswordStrength, string> = {
  weak: 'Faible',
  medium: 'Moyen',
  strong: 'Fort',
};

const colors: Record<PasswordStrength, string> = {
  weak: 'bg-red-500',
  medium: 'bg-amber-500',
  strong: 'bg-emerald-500',
};

interface PasswordStrengthBarProps {
  password: string;
}

export function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  if (!password) return null;

  const strength = getPasswordStrength(password);
  const levels = strength === 'weak' ? 1 : strength === 'medium' ? 2 : 4;

  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full bg-elevated transition-colors',
              i <= levels && colors[strength],
            )}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-muted">Force : {labels[strength]}</p>
    </div>
  );
}
