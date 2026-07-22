import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { loadCookieConsent, saveCookieConsent, subscribeCookieConsent } from '@/lib/cookie-consent';
import { Button } from '@/components/ui/button';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => setVisible(!loadCookieConsent());
    sync();
    return subscribeCookieConsent(sync);
  }, []);

  if (!visible) return null;

  const acceptAll = () => {
    saveCookieConsent({ essential: true, analytics: true, marketing: true });
    setVisible(false);
  };

  const essentialOnly = () => {
    saveCookieConsent({ essential: true, analytics: false, marketing: false });
    setVisible(false);
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-subtle bg-base/95 p-4 shadow-lg backdrop-blur-md md:p-6"
      role="dialog"
      aria-label="Préférences cookies"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-secondary leading-relaxed">
          Nous utilisons des cookies essentiels au fonctionnement du site et, avec votre accord, des
          cookies d&apos;analyse et marketing.{' '}
          <Link to={PUBLIC_ROUTES.cookies} className="font-medium text-accent hover:underline">
            Gérer les préférences
          </Link>
        </p>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={essentialOnly}>
            Essentiels uniquement
          </Button>
          <Button size="sm" onClick={acceptAll}>
            Tout accepter
          </Button>
        </div>
      </div>
    </div>
  );
}
