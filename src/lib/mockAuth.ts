/**
 * Mock login for development when backend is not running.
 * Replace with real POST /auth/login (or /api/auth/login) when NestJS auth is ready.
 */
import type { AuthSession } from '@/types';

const DEMO_USERS: Record<string, { password: string; role: 'MANAGER' | 'STORE_KEEPER' }> = {
  'manager@test.com': { password: 'manager1', role: 'MANAGER' },
  'store@test.com': { password: 'store1', role: 'STORE_KEEPER' },
};

export function mockLogin(email: string, password: string): AuthSession | null {
  const key = email.trim().toLowerCase();
  const user = DEMO_USERS[key];
  if (!user || user.password !== password) return null;
  const session: AuthSession = {
    user: {
      id: key,
      email: key,
      role: user.role,
    },
    token: `mock-token-${key}-${Date.now()}`,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  };
  return session;
}
