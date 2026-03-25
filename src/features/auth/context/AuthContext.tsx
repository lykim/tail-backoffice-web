import { createContext, useContext, useState, useCallback, useMemo, useEffect, type ReactNode } from 'react';
import { setAccessToken, getAccessToken } from '@/api/client';
import { queryClient } from '@/main';
import type { Membership, Permission } from '@/types/auth.types';

const MEMBERSHIPS_KEY = 'memberships';

interface AuthState {
  isAuthenticated: boolean;
  memberships: Membership[];
  isLoading: boolean;
}

interface AuthContextValue extends Omit<AuthState, 'isLoading'> {
  isLoading: boolean;
  login: (token: string, memberships: Membership[]) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  getAllPermissions: () => Permission[];
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadMemberships(): Membership[] {
  try {
    const stored = localStorage.getItem(MEMBERSHIPS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveMemberships(memberships: Membership[]) {
  localStorage.setItem(MEMBERSHIPS_KEY, JSON.stringify(memberships));
}

function clearMemberships() {
  localStorage.removeItem(MEMBERSHIPS_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    memberships: [],
    isLoading: true,
  });

  useEffect(() => {
    const token = getAccessToken();
    const memberships = loadMemberships();
    
    if (token && memberships.length > 0) {
      setAuthState({
        isAuthenticated: true,
        memberships,
        isLoading: false,
      });
    } else {
      setAuthState({
        isAuthenticated: false,
        memberships: [],
        isLoading: false,
      });
    }
  }, []);

  const login = useCallback((token: string, memberships: Membership[]) => {
    setAccessToken(token);
    saveMemberships(memberships);
    setAuthState({
      isAuthenticated: true,
      memberships,
      isLoading: false,
    });
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    clearMemberships();
    queryClient.clear();
    setAuthState({
      isAuthenticated: false,
      memberships: [],
      isLoading: false,
    });
  }, []);

  const getAllPermissions = useCallback((): Permission[] => {
    const allPermissions = authState.memberships.flatMap((m) => m.permissions);
    return [...new Set(allPermissions)];
  }, [authState.memberships]);

  const hasPermission = useCallback(
    (permission: Permission): boolean => {
      return getAllPermissions().includes(permission);
    },
    [getAllPermissions]
  );

  const hasAnyPermission = useCallback(
    (permissions: Permission[]): boolean => {
      const userPermissions = getAllPermissions();
      return permissions.some((p) => userPermissions.includes(p));
    },
    [getAllPermissions]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      ...authState,
      login,
      logout,
      hasPermission,
      hasAnyPermission,
      getAllPermissions,
    }),
    [authState, login, logout, hasPermission, hasAnyPermission, getAllPermissions]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
