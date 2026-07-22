import type { UserRole } from '@/types';
import {
  ADMIN_ROUTES,
  DRIVER_ROUTES,
  FARMER_ROUTES,
  PUBLIC_ROUTES,
  RESTAURANT_ROUTES,
} from '@/app/routes/paths';

export function getDashboardPath(role: UserRole): string {
  switch (role) {
    case 'farmer':
      return FARMER_ROUTES.dashboard;
    case 'restaurant':
      return RESTAURANT_ROUTES.catalogue;
    case 'driver':
      return DRIVER_ROUTES.home;
    case 'admin':
      return ADMIN_ROUTES.dashboard;
    default:
      return PUBLIC_ROUTES.home;
  }
}

export type PasswordStrength = 'weak' | 'medium' | 'strong';

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length < 6) return 'weak';
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const score = [password.length >= 8, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  if (score >= 3) return 'strong';
  if (score >= 2) return 'medium';
  return 'weak';
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '+221 77 XXX XX XX';
  return `+221 ${digits.slice(-9, -7)} XXX XX ${digits.slice(-2)}`;
}
