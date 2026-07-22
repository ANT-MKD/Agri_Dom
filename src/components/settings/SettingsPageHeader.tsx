interface SettingsPageHeaderProps {
  title?: string;
  subtitle: string;
}

export function SettingsPageHeader({
  title = 'Paramètres',
  subtitle,
}: SettingsPageHeaderProps) {
  return (
    <div>
      <p className="section-label">Compte</p>
      <h1 className="font-display text-2xl font-bold text-primary md:text-3xl">{title}</h1>
      <p className="mt-1 text-sm text-muted">{subtitle}</p>
    </div>
  );
}
