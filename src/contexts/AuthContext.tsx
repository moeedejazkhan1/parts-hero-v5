import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { UserRole, User } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// LocalStorage helpers
function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('partshero_user');
    if (raw) return JSON.parse(raw) as User;
  } catch { /* ignore */ }
  return null;
}

function storeUser(user: User | null) {
  try {
    if (user) localStorage.setItem('partshero_user', JSON.stringify(user));
    else localStorage.removeItem('partshero_user');
  } catch { /* ignore */ }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  // Persist user changes
  useEffect(() => { storeUser(user); }, [user]);

  const login = useCallback((email: string, _password: string, role: UserRole) => {
    const isJordan = email.toLowerCase().includes('jordan') || email.toLowerCase().includes('rwcpx');

    let name: string;
    let shopName: string;
    let location: string;
    let avatar: string | undefined;

    if (isJordan) {
      name = 'Jordan';
      shopName = 'RWC-Group';
      location = 'Phoenix, AZ';
      avatar = '/cj-avatar.png';
    } else {
      const localPart = email.split('@')[0];
      name = localPart.charAt(0).toUpperCase() + localPart.slice(1);
      shopName = "Tom's Diesel Repair";
      location = 'Phoenix, AZ';
    }

    setUser({
      id: '1',
      name,
      email,
      role,
      shopName,
      location,
      avatar,
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    storeUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
