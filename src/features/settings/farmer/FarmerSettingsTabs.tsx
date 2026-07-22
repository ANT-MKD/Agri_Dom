import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '@/app/providers/useToast';
import { FARMER_ROUTES } from '@/app/routes/paths';
import {
  loadNotificationPrefs,
  saveNotificationPrefs,
} from '@/lib/notification-prefs';
import type { NotificationType } from '@/data/mock/farmer-notifications';
import { useAuth } from '@/app/providers/useAuth';
import { CATALOG_FARMERS } from '@/data/mock/restaurant';
import { SENEGAL_CITIES } from '@/data/mock/cities';
import { FieldRow } from '@/components/settings/FieldRow';
import { SettingsCard } from '@/components/settings/SettingsCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { PasswordStrengthBar } from '@/features/auth/components/PasswordStrengthBar';
import { cn } from '@/lib/utils';

const PRODUCT_TYPES = ['Légumes', 'Fruits', 'Volaille', 'Viande', 'Céréales', 'Tubercules', 'Épices'] as const;

const FARMER_AVATAR = CATALOG_FARMERS[0].avatarUrl;

function useSaveToast() {
  const { success, error } = useToast();
  return {
    save: () => success('Modifications enregistrées'),
    saveError: (msg: string) => error(msg),
  };
}

export function FarmerProfileTab() {
  const { user } = useAuth();
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    firstName: user?.firstName ?? 'Mamadou',
    lastName: user?.lastName ?? 'Diallo',
    email: user?.email ?? 'mamadou@diambar.sn',
    phone: '77 123 45 67',
    lang: 'fr',
    bio: 'Producteur de tomates et oignons depuis 2015 à Thiès.',
  });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <SettingsCard
      title="Informations personnelles"
      description="Visibles par les restaurants partenaires."
      onSave={save}
    >
      <p className="text-sm text-muted">
        <Link to={FARMER_ROUTES.profilePreview} className="text-accent hover:underline">
          Voir l&apos;aperçu public de votre fiche
        </Link>
        {' · '}
        <Link to={FARMER_ROUTES.support} className="text-accent hover:underline">
          Support
        </Link>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <img
          src={FARMER_AVATAR}
          alt=""
          className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-500/30"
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
          <Input
            className="flex-1"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
        </div>
      </FieldRow>
      <FieldRow label="Langue préférée">
        <Select value={form.lang} onChange={(e) => set('lang', e.target.value)}>
          <option value="fr">Français</option>
          <option value="wo">Wolof</option>
          <option value="en">English</option>
        </Select>
      </FieldRow>
      <FieldRow label="Bio">
        <Textarea rows={3} value={form.bio} onChange={(e) => set('bio', e.target.value)} />
      </FieldRow>
    </SettingsCard>
  );
}

export function FarmerFarmTab() {
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    name: 'Ferme Diallo',
    city: 'Thiès',
    address: 'Route de Khombole, km 3',
    size: '5.5',
    types: ['Légumes', 'Tubercules'] as string[],
  });

  const toggle = (t: string) =>
    setForm((f) => ({
      ...f,
      types: f.types.includes(t) ? f.types.filter((x) => x !== t) : [...f.types, t],
    }));

  return (
    <SettingsCard
      title="Exploitation"
      description="Détails de votre exploitation agricole."
      onSave={save}
    >
      <FieldRow label="Nom de l'exploitation">
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </FieldRow>
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldRow label="Ville">
          <Select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
            {SENEGAL_CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </FieldRow>
        <FieldRow label="Superficie (ha)">
          <Input
            type="number"
            step="0.1"
            value={form.size}
            onChange={(e) => setForm({ ...form, size: e.target.value })}
          />
        </FieldRow>
      </div>
      <FieldRow label="Adresse précise">
        <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </FieldRow>
      <FieldRow label="Types de produits">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PRODUCT_TYPES.map((t) => (
            <label
              key={t}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors',
                form.types.includes(t)
                  ? 'border-emerald-500 bg-emerald-600/10 text-primary'
                  : 'border-subtle hover:border-emerald-500/40',
              )}
            >
              <input
                type="checkbox"
                checked={form.types.includes(t)}
                onChange={() => toggle(t)}
                className="accent-emerald-600"
              />
              {t}
            </label>
          ))}
        </div>
      </FieldRow>
    </SettingsCard>
  );
}

export function FarmerPaymentTab() {
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    wave: '77 123 45 67',
    orange: '78 200 33 44',
    free: '',
    primary: 'wave',
  });

  return (
    <SettingsCard
      title="Méthodes de paiement"
      description="Comptes mobile money pour recevoir vos paiements."
      onSave={save}
    >
      <FieldRow label="Wave">
        <Input
          value={form.wave}
          onChange={(e) => setForm({ ...form, wave: e.target.value })}
          placeholder="Numéro Wave"
        />
      </FieldRow>
      <FieldRow label="Orange Money">
        <Input
          value={form.orange}
          onChange={(e) => setForm({ ...form, orange: e.target.value })}
          placeholder="Numéro Orange Money"
        />
      </FieldRow>
      <FieldRow label="Free Money">
        <Input
          value={form.free}
          onChange={(e) => setForm({ ...form, free: e.target.value })}
          placeholder="Numéro Free Money"
        />
      </FieldRow>
      <FieldRow label="Méthode par défaut">
        <Select
          value={form.primary}
          onChange={(e) => setForm({ ...form, primary: e.target.value })}
        >
          <option value="wave">Wave</option>
          <option value="orange">Orange Money</option>
          <option value="free">Free Money</option>
        </Select>
      </FieldRow>
    </SettingsCard>
  );
}

export function FarmerSecurityTab() {
  const { save, saveError } = useSaveToast();
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' });
  const [twoFa, setTwoFa] = useState(false);

  const handleSave = () => {
    if (pwd.next && pwd.next !== pwd.confirm) {
      saveError('Les mots de passe ne correspondent pas');
      return;
    }
    save();
    setPwd({ current: '', next: '', confirm: '' });
  };

  return (
    <SettingsCard title="Sécurité" description="Protégez votre compte." onSave={handleSave}>
      <FieldRow label="Mot de passe actuel">
        <Input
          type="password"
          value={pwd.current}
          onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
          autoComplete="current-password"
        />
      </FieldRow>
      <FieldRow label="Nouveau mot de passe">
        <Input
          type="password"
          value={pwd.next}
          onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
          autoComplete="new-password"
        />
        <PasswordStrengthBar password={pwd.next} />
      </FieldRow>
      <FieldRow label="Confirmer le nouveau mot de passe">
        <Input
          type="password"
          value={pwd.confirm}
          onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
          autoComplete="new-password"
        />
      </FieldRow>
      <div className="flex items-center justify-between rounded-xl border border-subtle p-4">
        <div>
          <p className="text-sm font-medium text-primary">Authentification à 2 facteurs</p>
          <p className="text-xs text-muted">Recevez un code SMS à chaque connexion</p>
        </div>
        <Switch checked={twoFa} onCheckedChange={setTwoFa} />
      </div>
      <p className="text-xs text-muted">Session active : cet appareil · Dakar</p>
    </SettingsCard>
  );
}

export function FarmerNotificationsTab() {
  const { save } = useSaveToast();
  const [prefs, setPrefs] = useState(() => loadNotificationPrefs('farmer'));

  const items: { type: NotificationType; label: string; desc?: string }[] = [
    { type: 'order', label: 'Nouvelles commandes', desc: 'Alerte dès qu\'un restaurant passe commande' },
    { type: 'payment', label: 'Paiements reçus' },
    { type: 'message', label: 'Nouveaux messages' },
    { type: 'stock', label: 'Alertes stock bas' },
    { type: 'system', label: 'Offres et nouveautés' },
  ];

  const persist = () => {
    saveNotificationPrefs('farmer', prefs);
    save();
  };

  return (
    <SettingsCard
      title="Notifications"
      description="Les préférences push sont synchronisées avec la page Notifications."
      onSave={persist}
    >
      <p className="mb-4 text-sm">
        <Link to={FARMER_ROUTES.notifications} className="font-medium text-emerald-600 hover:underline">
          Ouvrir le centre de notifications →
        </Link>
      </p>
      {items.map(({ type, label, desc }) => (
        <div
          key={type}
          className="flex items-center justify-between gap-4 rounded-xl border border-subtle p-4"
        >
          <div>
            <p className="text-sm font-medium text-primary">{label}</p>
            {desc && <p className="text-xs text-muted">{desc}</p>}
          </div>
          <Switch
            checked={prefs[type].push}
            onCheckedChange={(v) =>
              setPrefs((p) => ({ ...p, [type]: { ...p[type], push: v } }))
            }
          />
        </div>
      ))}
    </SettingsCard>
  );
}

export function FarmerSubscriptionTab() {
  const { save } = useSaveToast();

  return (
    <SettingsCard
      title="Abonnement"
      description="Débloquez des outils avancés pour votre exploitation."
      onSave={save}
      saveLabel="Mettre à jour le plan"
    >
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-600/5 p-4">
        <p className="text-sm text-muted">Plan actuel</p>
        <p className="font-display text-xl font-bold text-primary">Gratuit</p>
        <ul className="mt-3 space-y-1 text-sm text-secondary">
          <li>· Catalogue jusqu&apos;à 12 produits</li>
          <li>· Commission 10 % par commande</li>
          <li>· Support email</li>
        </ul>
      </div>
      <div className="rounded-xl border border-subtle p-4">
        <p className="font-medium text-primary">Premium — 15 000 FCFA / mois</p>
        <p className="mt-1 text-sm text-muted">
          Produits illimités, analytics avancés, priorité support et badge vérifié.
        </p>
        <Button type="button" className="mt-4" variant="outline" asChild>
          <Link to={FARMER_ROUTES.subscription}>Passer au Premium</Link>
        </Button>
      </div>
    </SettingsCard>
  );
}
