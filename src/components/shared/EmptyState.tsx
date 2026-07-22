import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick?: () => void; to?: string };
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-subtle bg-surface/50 px-6 py-14 text-center',
        className,
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated">
        <Icon className="h-7 w-7 text-muted" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-primary">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-secondary">{description}</p>}
      {action &&
        (action.to ? (
          <Button className="mt-6" variant="outline" asChild>
            <Link to={action.to}>{action.label}</Link>
          </Button>
        ) : (
          <Button className="mt-6" variant="outline" type="button" onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
    </div>
  );
}
