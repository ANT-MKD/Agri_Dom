import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '@/app/providers/useToast';
import { RESTAURANT_ROUTES } from '@/app/routes/paths';
import {
  loadNotificationPrefs,
  saveNotificationPrefs,
} from '@/lib/notification-prefs';
import { useAuth } from '@/app/providers/useAuth';
import { RESTAURANT_PROFILE } from '@/data/mock/restaurant';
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

function useSaveToast() {
  const { success, error } = useToast();
  return {
    save: () => success('Modifications enregistrées'),
    saveError: (msg: string) => error(msg),
  };
}

export function RestaurantProfileTab() {
  const { user } = useAuth();
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    name: user?.displayName ?? RESTAURANT_PROFILE.name,
    type: 'Gastronomique',
    email: user?.email ?? 'baobab@diambar.sn',
    phone: '77 456 78 90',
    contactName: 'Aminata Sow',
    lang: 'fr',
    description: 'Restaurant gastronomique sénégalais — produits locaux et circuit court.',
  });
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <SettingsCard
      title="Établissement"
      description="Informations visibles par vos fournisseurs."
      onSave={save}
    >
      <p className="text-sm text-muted">
        <Link to={RESTAURANT_ROUTES.support} className="text-accent hover:underline">
          Contacter le support
        </Link>
        {' · '}
        <Link to={RESTAURANT_ROUTES.recurring} className="text-accent hover:underline">
          Commandes récurrentes
        </Link>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-600/15 font-display text-2xl font-bold text-emerald-600">
          {form.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <Button type="button" variant="outline" size="sm">
            Changer le logo
          </Button>
          <p className="mt-2 text-xs text-muted">PNG ou SVG, max 2 Mo</p>
        </div>
      </div>
      <FieldRow label="Nom du restaurant">
        <Input value={form.name} onChange={(e) => set('name', e.target.value)} />
      </FieldRow>
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldRow label="Type d'établissement">
          <Select value={form.type} onChange={(e) => set('type', e.target.value)}>
            <option value="Gastronomique">Gastronomique</option>
            <option value="Traditionnel">Traditionnel</option>
            <option value="Fast-casual">Fast-casual</option>
            <option value="Hôtel">Hôtel / Restauration collective</option>
          </Select>
        </FieldRow>
        <FieldRow label="Langue préférée">
          <Select value={form.lang} onChange={(e) => set('lang', e.target.value)}>
            <option value="fr">Français</option>
            <option value="wo">Wolof</option>
            <option value="en">English</option>
          </Select>
        </FieldRow>
      </div>
      <FieldRow label="Responsable des achats">
        <Input value={form.contactName} onChange={(e) => set('contactName', e.target.value)} />
      </FieldRow>
      <FieldRow label="Email professionnel">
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
      <FieldRow label="Description">
        <Textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} />
      </FieldRow>
      <p className="text-sm">
        Plan actuel :{' '}
        <span className="font-semibold text-emerald-600">{RESTAURANT_PROFILE.plan}</span>
      </p>
    </SettingsCard>
  );
}

export function RestaurantDeliveryTab() {
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    address: '12 Avenue Léopold Sédar Senghor, Dakar Plateau',
    city: 'Dakar',
    zones: ['Dakar', 'Thiès'],
    slot: 'Demain 8h–12h',
    instructions: 'Entrée par la cour arrière, sonner au local cuisine.',
  });

  const toggleZone = (z: string) =>
    setForm((f) => ({
      ...f,
      zones: f.zones.includes(z) ? f.zones.filter((x) => x !== z) : [...f.zones, z],
    }));

  return (
    <SettingsCard
      title="Livraison"
      description="Adresse et zones de réception des commandes."
      onSave={save}
    >
      <FieldRow label="Adresse de livraison">
        <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </FieldRow>
      <FieldRow label="Ville">
        <Select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
          {SENEGAL_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </FieldRow>
      <FieldRow label="Zones de livraison acceptées">
        <div className="flex flex-wrap gap-2">
          {['Dakar', 'Thiès', 'Mbour', 'Rufisque', 'Pikine'].map((z) => (
            <label
              key={z}
              className={cn(
                'cursor-pointer rounded-xl border px-3 py-2 text-sm transition-colors',
                form.zones.includes(z)
                  ? 'border-emerald-500 bg-emerald-600/10'
                  : 'border-subtle',
              )}
            >
              <input
                type="checkbox"
                className="mr-2 accent-emerald-600"
                checked={form.zones.includes(z)}
                onChange={() => toggleZone(z)}
              />
              {z}
            </label>
          ))}
        </div>
      </FieldRow>
      <FieldRow label="Créneau préféré par défaut">
        <Select value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })}>
          <option value="Aujourd'hui 14h–18h">Aujourd&apos;hui 14h–18h</option>
          <option value="Demain 8h–12h">Demain 8h–12h</option>
          <option value="Demain 14h–18h">Demain 14h–18h</option>
        </Select>
      </FieldRow>
      <FieldRow label="Instructions livreur">
        <Textarea
          rows={2}
          value={form.instructions}
          onChange={(e) => setForm({ ...form, instructions: e.target.value })}
        />
      </FieldRow>
    </SettingsCard>
  );
}

export function RestaurantPaymentTab() {
  const { save } = useSaveToast();
  const [form, setForm] = useState({
    wave: '77 456 78 90',
    orange: '78 111 22 33',
    free: '',
    primary: 'wave',
    billingEmail: 'compta@lebaobab.sn',
  });

  return (
    <SettingsCard
      title="Paiement & facturation"
      description="Comptes utilisés pour régler vos commandes fournisseurs."
      onSave={save}
    >
      <FieldRow label="Email facturation">
        <Input
          type="email"
          value={form.billingEmail}
          onChange={(e) => setForm({ ...form, billingEmail: e.target.value })}
        />
      </FieldRow>
      <FieldRow label="Wave">
        <Input value={form.wave} onChange={(e) => setForm({ ...form, wave: e.target.value })} />
      </FieldRow>
      <FieldRow label="Orange Money">
        <Input value={form.orange} onChange={(e) => setForm({ ...form, orange: e.target.value })} />
      </FieldRow>
      <FieldRow label="Free Money">
        <Input
          value={form.free}
          onChange={(e) => setForm({ ...form, free: e.target.value })}
          placeholder="Optionnel"
        />
      </FieldRow>
      <FieldRow label="Méthode par défaut au checkout">
        <Select value={form.primary} onChange={(e) => setForm({ ...form, primary: e.target.value })}>
          <option value="wave">Wave</option>
          <option value="orange_money">Orange Money</option>
          <option value="free_money">Free Money</option>
          <option value="cash_on_delivery">Paiement à la livraison</option>
        </Select>
      </FieldRow>
    </SettingsCard>
  );
}

export function RestaurantSecurityTab() {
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
    <SettingsCard title="Sécurité" description="Protégez l'accès à votre établissement." onSave={handleSave}>
      <FieldRow label="Mot de passe actuel">
        <Input
          type="password"
          value={pwd.current}
          onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
        />
      </FieldRow>
      <FieldRow label="Nouveau mot de passe">
        <Input
          type="password"
          value={pwd.next}
          onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
        />
        <PasswordStrengthBar password={pwd.next} />
      </FieldRow>
      <FieldRow label="Confirmer">
        <Input
          type="password"
          value={pwd.confirm}
          onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
        />
      </FieldRow>
      <div className="flex items-center justify-between rounded-xl border border-subtle p-4">
        <div>
          <p className="text-sm font-medium text-primary">Authentification à 2 facteurs</p>
          <p className="text-xs text-muted">Code SMS à chaque connexion</p>
        </div>
        <Switch checked={twoFa} onCheckedChange={setTwoFa} />
      </div>
    </SettingsCard>
  );
}

export function RestaurantNotificationsTab() {
  const { save } = useSaveToast();
  const [prefs, setPrefs] = useState(() => loadNotificationPrefs('restaurant'));

  const persist = () => {
    saveNotificationPrefs('restaurant', prefs);
    save();
  };

  return (
    <SettingsCard
      title="Notifications"
      description="Synchronisé avec le centre de notifications."
      onSave={persist}
    >
      <p className="mb-4 text-sm">
        <Link
          to={RESTAURANT_ROUTES.notifications}
          className="font-medium text-amber-600 hover:underline"
        >
          Ouvrir le centre de notifications →
        </Link>
      </p>
      {(
        [
          ['order', 'Commandes & livraisons'],
          ['message', 'Messages'],
          ['payment', 'Paiements & factures'],
          ['system', 'Système & offres'],
        ] as const
      ).map(([type, label]) => (
        <div
          key={type + label}
          className="flex items-center justify-between rounded-xl border border-subtle p-4"
        >
          <p className="text-sm font-medium text-primary">{label}</p>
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
