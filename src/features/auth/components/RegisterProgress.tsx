import { cn } from '@/lib/utils';

const STEPS = [
  'Profil',
  'Informations',
  'Détails',
  'Vérification',
];

interface RegisterProgressProps {
  currentStep: number;
}

export function RegisterProgress({ currentStep }: RegisterProgressProps) {
  return (
    <div className="mb-8 w-full max-w-lg">
      <div className="mb-2 flex justify-between text-xs text-muted">
        <span>
          Étape {currentStep} sur 4
        </span>
        <span>{STEPS[currentStep - 1]}</span>
      </div>
      <div className="flex gap-2">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors duration-300',
              i < currentStep ? 'bg-emerald-600' : 'bg-elevated',
            )}
          />
        ))}
      </div>
    </div>
  );
}
