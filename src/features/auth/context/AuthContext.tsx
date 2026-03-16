import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import { setAccessToken } from '@/api/client';
import type { Membership, Permission } from '@/types/auth.types';

interface AuthState {
  isAuthenticated: boolean;
  memberships: Membership[];
}

interface AuthContextValue extends AuthState {
  login: (token: string, memberships: Membership[]) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  getAllPermissions: () => Permission[];
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    memberships: [],
  });

  const login = useCallback((token: string, memberships: Membership[]) => {
    setAccessToken(token);
    setAuthState({
      isAuthenticated: true,
      memberships,
    });
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    setAuthState({
      isAuthenticated: false,
      memberships: [],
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
