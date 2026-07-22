export type CookieConsent = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
};

const KEY = 'diambar-cookie-consent';

export function loadCookieConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CookieConsent) : null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(consent: Omit<CookieConsent, 'decidedAt'>): CookieConsent {
  const full: CookieConsent = { ...consent, essential: true, decidedAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(full));
  window.dispatchEvent(new CustomEvent('diambar-cookie-consent'));
  return full;
}

export function subscribeCookieConsent(cb: () => void): () => void {
  const handler = () => cb();
  window.addEventListener('diambar-cookie-consent', handler);
  return () => window.removeEventListener('diambar-cookie-consent', handler);
}
