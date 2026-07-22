import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AuthUser } from '@/types/auth';
import type { UserRole } from '@/types';
import { ADMIN_ACCESS_CODE, DEMO_ACCOUNTS } from '@/features/auth/constants';
import { getDashboardPath } from '@/features/auth/utils';
import {
  clearSession,
  createSession,
  loadSession,
  saveSession,
  validateSession,
} from '@/lib/auth-session';
import { AuthContext, type AuthContextValue } from './auth-context';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = loadSession();
    setUser(session?.user ?? null);
    setIsLoading(false);
  }, []);

  const persist = useCallback((u: AuthUser | null) => {
    if (u) {
      const session = createSession(u);
      saveSession(session);
      setUser(session.user);
    } else {
      clearSession();
      setUser(null);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600));

    const normalized = email.trim().toLowerCase();
    const demo = DEMO_ACCOUNTS[normalized];

    if (demo && demo.password === password) {
      const authUser: AuthUser = {
        id: `user-${demo.role}`,
        email: normalized,
        firstName: demo.firstName,
        lastName: demo.lastName,
        phone: '+221771234567',
        city: 'Dakar',
        role: demo.role,
        displayName: demo.displayName ?? `${demo.firstName} ${demo.lastName}`,
      };
      persist(authUser);
      return { success: true, role: demo.role };
    }

    return {
      success: false,
      error: 'Email ou mot de passe incorrect.',
    };
  }, [persist]);

  const logout = useCallback(() => persist(null), [persist]);

  const register = useCallback(
    (data: Omit<AuthUser, 'id'> & { adminCode?: string }) => {
      const { adminCode, ...profile } = data;
      if (profile.role === 'admin' && adminCode !== ADMIN_ACCESS_CODE) {
        throw new Error('Code administrateur invalide');
      }
      persist({
        ...profile,
        id: `user-${profile.role}-${Date.now()}`,
      });
    },
    [persist],
  );

  const getRedirectPath = useCallback(
    (role?: UserRole) => getDashboardPath(role ?? user?.role ?? 'farmer'),
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, isLoading, login, logout, register, getRedirectPath }),
    [user, isLoading, login, logout, register, getRedirectPath],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Vérifie la session au chargement des routes protégées */
export function useSessionGuard(): boolean {
  const session = loadSession();
  return validateSession(session);
}
