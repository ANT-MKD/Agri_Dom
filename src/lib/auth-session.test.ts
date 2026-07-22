import { describe, expect, it } from 'vitest';
import { createSession, validateSession } from './auth-session';
import type { AuthUser } from '@/types/auth';

const demoUser: AuthUser = {
  id: 'user-farmer',
  email: 'mamadou@diambar.sn',
  firstName: 'Mamadou',
  lastName: 'Diallo',
  phone: '+221771234567',
  city: 'Dakar',
  role: 'farmer',
  displayName: 'Mamadou Diallo',
};

describe('auth-session', () => {
  it('valide une session créée localement', () => {
    const session = createSession(demoUser, 60_000);
    expect(validateSession(session)).toBe(true);
  });

  it('rejette un token falsifié', () => {
    const session = createSession(demoUser, 60_000);
    const tampered = { ...session, token: 'invalid' };
    expect(validateSession(tampered)).toBe(false);
  });

  it('rejette une session expirée', () => {
    const session = createSession(demoUser, -1);
    expect(validateSession(session)).toBe(false);
  });
});
