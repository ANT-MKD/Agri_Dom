import { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadZoneProps {
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  accept?: string;
}

export function FileUploadZone({
  label,
  file,
  onFileChange,
  accept = 'image/*',
}: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const preview = file ? URL.createObjectURL(file) : null;

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-secondary">{label}</p>
      {file && preview ? (
        <div className="relative inline-block">
          <img src={preview} alt="" className="h-24 w-24 rounded-xl object-cover" />
          <button
            type="button"
            onClick={() => onFileChange(null)}
            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[var(--border-default)]',
            'bg-surface px-6 py-8 text-sm text-muted transition-colors hover:border-emerald-600/40 hover:bg-elevated',
          )}
        >
          <Upload className="h-8 w-8 text-muted" />
          Glissez vos fichiers ici ou cliquez pour parcourir
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
