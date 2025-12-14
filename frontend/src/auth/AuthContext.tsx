import React, { createContext, useContext, useMemo, useState } from 'react';
import type { User } from '../types';

type AuthState = {
  token: string | null;
  user: User | null;
  setAuth: (next: { token: string; user: User }) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

const LS_TOKEN = 'sweetshop.token';
const LS_USER = 'sweetshop.user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(LS_TOKEN));
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(LS_USER);
    return raw ? (JSON.parse(raw) as User) : null;
  });

  const value = useMemo<AuthState>(
    () => ({
      token,
      user,
      setAuth: (next) => {
        setToken(next.token);
        setUser(next.user);
        localStorage.setItem(LS_TOKEN, next.token);
        localStorage.setItem(LS_USER, JSON.stringify(next.user));
      },
      logout: () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem(LS_TOKEN);
        localStorage.removeItem(LS_USER);
      },
    }),
    [token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
