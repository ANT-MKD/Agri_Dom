import { Button } from '@/components/ui/button';

interface SettingsCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  onSave?: () => void;
  saveLabel?: string;
}

export function SettingsCard({
  title,
  description,
  children,
  onSave,
  saveLabel = 'Enregistrer',
}: SettingsCardProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave?.();
      }}
      className="card-surface space-y-5 p-6"
    >
      <div>
        <h3 className="font-display text-lg font-semibold text-primary">{title}</h3>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
      <div className="flex justify-end border-t border-subtle pt-4">
        <Button type="submit">{saveLabel}</Button>
      </div>
    </form>
  );
}
