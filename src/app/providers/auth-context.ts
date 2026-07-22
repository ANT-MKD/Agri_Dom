import { createContext } from 'react';
import type { AuthUser } from '@/types/auth';
import type { UserRole } from '@/types';

export interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  login: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; error?: string; role?: UserRole }>;
  logout: () => void;
  register: (data: Omit<AuthUser, 'id'> & { adminCode?: string }) => void;
  getRedirectPath: (role?: UserRole) => string;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
