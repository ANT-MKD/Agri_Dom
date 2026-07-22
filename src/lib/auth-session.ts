import type { AuthUser } from '@/types/auth';
import type { UserRole } from '@/types';

const SESSION_KEY = 'diambar-auth-session';
/** Secret local (démo) — en prod, côté serveur uniquement */
const APP_SECRET = 'diambar-local-v1';

export interface AuthSession {
  user: AuthUser;
  token: string;
  expiresAt: number;
}

function buildToken(email: string, role: UserRole, expiresAt: number): string {
  const payload = `${email}|${role}|${expiresAt}|${APP_SECRET}`;
  return btoa(payload);
}

export function createSession(user: AuthUser, ttlMs = 7 * 24 * 60 * 60 * 1000): AuthSession {
  const expiresAt = Date.now() + ttlMs;
  const token = buildToken(user.email, user.role, expiresAt);
  return { user, token, expiresAt };
}

export function validateSession(session: AuthSession | null): session is AuthSession {
  if (!session?.user?.email || !session.token) return false;
  if (Date.now() > session.expiresAt) return false;
  const expected = buildToken(session.user.email, session.user.role, session.expiresAt);
  return session.token === expected;
}

export function saveSession(session: AuthSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    return validateSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

/** Empêche la modification du rôle dans localStorage sans reconnexion */
export function assertSessionUser(user: AuthUser): boolean {
  const session = loadSession();
  if (!session) return false;
  return (
    session.user.email === user.email &&
    session.user.role === user.role &&
    session.user.id === user.id
  );
}
