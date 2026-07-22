import { useEffect, useState } from 'react';
import { PublicPageLayout } from '@/components/layout/PublicPageLayout';
import {
  loadCookieConsent,
  saveCookieConsent,
  type CookieConsent,
} from '@/lib/cookie-consent';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function CookiesPage() {
  const [prefs, setPrefs] = useState<CookieConsent>({
    essential: true,
    analytics: false,
    marketing: false,
    decidedAt: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const c = loadCookieConsent();
    if (c) setPrefs(c);
  }, []);

  const save = () => {
    saveCookieConsent({
      essential: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <PublicPageLayout
      title="Politique cookies"
      subtitle="Gérez les traceurs utilisés sur diambar-agro.sn et l'application web."
    >
      <div className="space-y-4">
        <div className="card-surface flex items-center justify-between p-5">
          <div>
            <Label>Cookies essentiels</Label>
            <p className="mt-1 text-sm text-muted">Session, panier, préférences — toujours actifs.</p>
          </div>
          <Switch checked disabled onCheckedChange={() => undefined} />
        </div>
        <div className="card-surface flex items-center justify-between p-5">
          <div>
            <Label>Analytics</Label>
            <p className="mt-1 text-sm text-muted">Mesure d&apos;audience anonymisée.</p>
          </div>
          <Switch
            checked={prefs.analytics}
            onCheckedChange={(v) => setPrefs({ ...prefs, analytics: v })}
          />
        </div>
        <div className="card-surface flex items-center justify-between p-5">
          <div>
            <Label>Marketing</Label>
            <p className="mt-1 text-sm text-muted">Personnalisation et campagnes ciblées.</p>
          </div>
          <Switch
            checked={prefs.marketing}
            onCheckedChange={(v) => setPrefs({ ...prefs, marketing: v })}
          />
        </div>
      </div>
      <Button className="mt-6" onClick={save}>
        {saved ? 'Préférences enregistrées' : 'Enregistrer mes choix'}
      </Button>
    </PublicPageLayout>
  );
}
