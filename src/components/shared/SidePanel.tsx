import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

export function SidePanel({ open, onClose, title, children, className }: SidePanelProps) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Fermer le panneau"
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-subtle bg-background shadow-xl',
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-subtle px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-primary">{title}</h2>
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Fermer">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </aside>
    </>
  );
}
