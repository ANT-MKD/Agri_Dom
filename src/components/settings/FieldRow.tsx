import { Label } from '@/components/ui/label';

interface FieldRowProps {
  label: string;
  children: React.ReactNode;
  hint?: string;
}

export function FieldRow({ label, children, hint }: FieldRowProps) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}
