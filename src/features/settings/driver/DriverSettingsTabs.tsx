import { useState } from 'react';
import { useToast } from '@/app/providers/useToast';
import { useAuth } from '@/app/providers/useAuth';
import { useDriverData } from '@/features/driver/context/DriverDataProvider';
import { DEMO_DRIVERS } from '@/data/mock/demo';
import { DRIVER_PROFILE } from '@/data/mock/driver';
import { FieldRow } from '@/components/settings/FieldRow';
import { SettingsCard } from '@/components/settings/SettingsCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { PasswordStrengthBar } from '@/features/auth/components/PasswordStrengthBar';

const DRIVER_AVATAR = DEMO_DRIVERS[0].avatarUrl;

export function DriverProfileTab() {
  const { user } = useAuth();
  const { profile, updateProfile } = useDriverData();
  const [form, setForm] = useState({
    firstName: user?.firstName ?? 'Oumar',
    lastName: user?.lastName ?? 'Ba',
    email: user?.email ?? 'oumar@diambar.sn',
    phone: '77 456 78 90',
  });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <SettingsCard
      title="Informations personnelles"
      description="Visibles par les agriculteurs et restaurants."
      onSave={() => updateProfile({})}
    >
      <div className="flex flex-wrap items-center gap-4">
        <img
          src={DRIVER_AVATAR}
          alt=""
          className="h-20 w-20 rounded-full object-cover ring-2 ring-sky-500/30"
        />
        <div>
          <Button type="button" variant="outline" size="sm">
            Changer la photo
          </Button>
          <p className="mt-2 text-xs text-muted">JPG ou PNG, max 2 Mo</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldRow label="Prénom">
          <Input value={form.firstName} onChange={(e) => set('firstName', e.target.value)} />
        </FieldRow>
        <FieldRow label="Nom">
          <Input value={form.lastName} onChange={(e) => set('lastName', e.target.value)} />
        </FieldRow>
      </div>
      <FieldRow label="Email">
        <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
      </FieldRow>
      <FieldRow label="Téléphone">
        <div className="flex gap-2">
          <span className="inline-flex h-11 shrink-0 items-center rounded-[10px] border border-subtle bg-elevated px-3 text-sm">
            🇸🇳 +221
          </span>
          <Input className="flex-1" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        </div>
      </FieldRow>
      <div className="flex items-center justify-between rounded-xl border border-subtle bg-elevated/50 p-4">
        <div>
          <p className="font-medium text-primary">Disponible pour des missions</p>
          <p className="text-sm text-muted">Recevoir les nouvelles courses</p>
        </div>
        <Switch
          checked={profile.available}
          onCheckedChange={(v) => updateProfile({ available: v })}
        />
      </div>
    </SettingsCard>
  );
}

export function DriverVehicleTab() {
  const { profile, updateProfile } = useDriverData();
  const [vehicle, setVehicle] = useState(profile.vehicle);
  const [plate, setPlate] = useState(profile.licensePlate);
  const [license, setLicense] = useState(profile.licenseNumber);

  return (
    <SettingsCard
      title="Véhicule"
      description="Moto, voiture ou utilitaire enregistré."
      onSave={() =>
        updateProfile({
          vehicle,
          licensePlate: plate,
          licenseNumber: license,
        })
      }
    >
      <FieldRow label="Type de véhicule">
        <Input value={vehicle} onChange={(e) => setVehicle(e.target.value)} />
      </FieldRow>
      <FieldRow label="Immatriculation">
        <Input value={plate} onChange={(e) => setPlate(e.target.value)} />
      </FieldRow>
      <FieldRow label="Numéro de permis">
        <Input value={license} onChange={(e) => setLicense(e.target.value)} />
      </FieldRow>
      <div className="flex flex-wrap gap-2">
        {profile.zones.map((z) => (
          <span
            key={z}
            className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sm text-sky-700"
          >
            {z}
          </span>
        ))}
      </div>
      <p className="text-xs text-muted">
        {DRIVER_PROFILE.missionsTotal} missions · note {DRIVER_PROFILE.rating} · depuis{' '}
        {DRIVER_PROFILE.memberSince}
      </p>
    </SettingsCard>
  );
}

export function DriverWalletTab() {
  const { profile, updateProfile } = useDriverData();
  const [wave, setWave] = useState(profile.wavePhone);
  const [orange, setOrange] = useState(profile.orangePhone);

  return (
    <SettingsCard
      title="Mobile money"
      description="Recevez vos frais de livraison sur Wave ou Orange Money."
      onSave={() => updateProfile({ wavePhone: wave, orangePhone: orange })}
    >
      <FieldRow label="Wave (+221)">
        <Input
          placeholder="77 XXX XX XX"
          value={wave}
          onChange={(e) => setWave(e.target.value)}
        />
      </FieldRow>
      <FieldRow label="Orange Money (+221)">
        <Input
          placeholder="78 XXX XX XX"
          value={orange}
          onChange={(e) => setOrange(e.target.value)}
        />
      </FieldRow>
      <p className="text-sm text-muted">
        Les paiements sont déclenchés après confirmation de livraison. Priorité Wave si renseigné.
      </p>
    </SettingsCard>
  );
}

export function DriverSecurityTab() {
  const { success } = useToast();
  const [pwd, setPwd] = useState('');
  const [pwd2, setPwd2] = useState('');

  const save = () => {
    if (pwd.length < 8) return;
    if (pwd !== pwd2) return;
    success('Mot de passe mis à jour (démo)');
    setPwd('');
    setPwd2('');
  };

  return (
    <SettingsCard title="Sécurité" description="Mot de passe et sessions." onSave={save}>
      <FieldRow label="Nouveau mot de passe">
        <Input
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          autoComplete="new-password"
        />
      </FieldRow>
      {pwd.length > 0 && <PasswordStrengthBar password={pwd} />}
      <FieldRow label="Confirmer">
        <Input
          type="password"
          value={pwd2}
          onChange={(e) => setPwd2(e.target.value)}
          autoComplete="new-password"
        />
      </FieldRow>
    </SettingsCard>
  );
}

export function DriverNotificationsPrefsTab() {
  const { success } = useToast();
  const [prefs, setPrefs] = useState({
    missions: true,
    payments: true,
    messages: true,
    marketing: false,
  });

  const toggle = (k: keyof typeof prefs) =>
    setPrefs((p) => ({ ...p, [k]: !p[k] }));

  return (
    <SettingsCard
      title="Préférences de notification"
      description="Push et SMS (simulation)."
      onSave={() => success('Préférences enregistrées')}
    >
      {(
        [
          ['missions', 'Nouvelles missions', 'Alertes quand une course est disponible'],
          ['payments', 'Paiements', 'Versements Wave / Orange Money'],
          ['messages', 'Messages', 'Contact agriculteur ou restaurant'],
          ['marketing', 'Actualités', 'Promotions et conseils livreur'],
        ] as const
      ).map(([key, title, desc]) => (
        <div
          key={key}
          className="flex items-center justify-between gap-4 rounded-xl border border-subtle p-4"
        >
          <div>
            <p className="font-medium text-primary">{title}</p>
            <p className="text-sm text-muted">{desc}</p>
          </div>
          <Switch checked={prefs[key]} onCheckedChange={() => toggle(key)} />
        </div>
      ))}
    </SettingsCard>
  );
}
