import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { loadJSON, saveJSON } from '@/lib/storage';
import type { User } from '@/types';

type AuthContextType = {
  user: User | null;
  login: (email: string, name: string, role: User['role']) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = loadJSON<User | null>('vccp_user', null);
    if (saved) setUser(saved);
  }, []);

  const login = (email: string, name: string, role: User['role']) => {
    const u: User = { email, name, role };
    setUser(u);
    saveJSON('vccp_user', u);
  };

  const logout = () => {
    setUser(null);
    saveJSON('vccp_user', null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  return useContext(AuthContext);
}
