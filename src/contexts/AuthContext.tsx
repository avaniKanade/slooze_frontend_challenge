import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AuthSession, User } from '@/types';

const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  EXPIRES: 'expiresAt',
} as const;

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (role: 'MANAGER' | 'STORE_KEEPER') => boolean;
  canAccessDashboard: boolean;
  canViewProducts: boolean;
  canEditProducts: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStoredSession(): { user: User | null; token: string | null } {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    const expiresAt = localStorage.getItem(STORAGE_KEYS.EXPIRES);
    if (!token || !raw) return { user: null, token: null };
    if (expiresAt && Number(expiresAt) < Date.now()) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.EXPIRES);
      return { user: null, token: null };
    }
    const user = JSON.parse(raw) as User;
    return { user, token };
  } catch {
    return { user: null, token: null };
  }
}

function saveSession(session: AuthSession) {
  localStorage.setItem(STORAGE_KEYS.TOKEN, session.token);
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(session.user));
  if (session.expiresAt != null) {
    localStorage.setItem(STORAGE_KEYS.EXPIRES, String(session.expiresAt));
  }
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.EXPIRES);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const { user: u, token: t } = loadStoredSession();
    setUser(u);
    setToken(t);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        const session: AuthSession = {
          user: data.user,
          token: data.token,
          expiresAt: data.expiresAt,
        };
        saveSession(session);
        setUser(session.user);
        setToken(session.token);
        return;
      }
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message ?? 'Login failed');
    } catch (e) {
      const { mockLogin } = await import('@/lib/mockAuth');
      const session = mockLogin(email, password);
      if (session) {
        saveSession(session);
        setUser(session.user);
        setToken(session.token);
        return;
      }
      throw e instanceof Error ? e : new Error('Login failed');
    }
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setToken(null);
  }, []);

  const hasRole = useCallback(
    (role: 'MANAGER' | 'STORE_KEEPER') => user?.role === role,
    [user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: !!user && !!token,
      login,
      logout,
      hasRole,
      canAccessDashboard: user?.role === 'MANAGER',
      canViewProducts: !!user,
      canEditProducts: !!user,
    }),
    [user, token, login, logout, hasRole]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
