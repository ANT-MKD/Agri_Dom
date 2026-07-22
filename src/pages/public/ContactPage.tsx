import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useToast } from '@/app/providers/useToast';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { CONTACT } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import type { UserRole } from '@/types';

const ROLES: { value: UserRole | 'visitor'; label: string }[] = [
  { value: 'visitor', label: 'Visiteur / autre' },
  { value: 'farmer', label: 'Agriculteur' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'driver', label: 'Livreur' },
];

export default function ContactPage() {
  const { success } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'visitor' as UserRole | 'visitor',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.message.trim().length < 10) {
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
    success('Votre message a bien été envoyé. Nous vous répondrons sous 24 h ouvrées.');
  };

  return (
    <PublicPageLayout
      title="Nous contacter"
      subtitle="Une question sur la plateforme, un partenariat ou un incident ? Écrivez-nous."
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <aside className="space-y-6 lg:col-span-2">
          <div className="card-surface space-y-4 p-5">
            <p className="font-display font-semibold text-primary">Coordonnées</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 text-sm text-secondary hover:text-primary"
            >
              <Mail className="h-4 w-4 shrink-0 text-emerald-600" />
              {CONTACT.email}
            </a>
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 text-sm text-secondary hover:text-primary"
            >
              <Phone className="h-4 w-4 shrink-0 text-emerald-600" />
              {CONTACT.phone}
            </a>
            <p className="flex items-start gap-3 text-sm text-secondary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              {CONTACT.address}
            </p>
            <a
              href="https://wa.me/221770000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Business
            </a>
          </div>

          <p className="text-sm text-muted">
            Déjà client ? Consultez le{' '}
            <Link to={PUBLIC_ROUTES.help} className="text-accent hover:underline">
              centre d&apos;aide
            </Link>{' '}
            ou connectez-vous pour ouvrir un ticket depuis votre tableau de bord.
          </p>
        </aside>

        <div className="lg:col-span-3">
          {sent ? (
            <div className="card-surface p-8 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-600">
                <Mail className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-primary">
                Merci, {form.name.split(' ')[0]} !
              </h2>
              <p className="mt-2 text-secondary">
                Notre équipe support traitera votre demande et vous répondra par email ou téléphone.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Button variant="outline" onClick={() => setSent(false)}>
                  Envoyer un autre message
                </Button>
                <Button asChild>
                  <Link to={PUBLIC_ROUTES.home}>Accueil</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">Nom complet</Label>
                  <Input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-phone">Téléphone</Label>
                  <Input
                    id="contact-phone"
                    placeholder="+221 77 …"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-role">Vous êtes</Label>
                  <Select
                    id="contact-role"
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value as UserRole | 'visitor' })
                    }
                    className="mt-1.5"
                  >
                    {ROLES.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="contact-subject">Sujet</Label>
                <Input
                  id="contact-subject"
                  required
                  placeholder="Partenariat, bug, facturation…"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  required
                  rows={5}
                  minLength={10}
                  placeholder="Décrivez votre demande (min. 10 caractères)…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi…
                  </>
                ) : (
                  'Envoyer le message'
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </PublicPageLayout>
  );
}
