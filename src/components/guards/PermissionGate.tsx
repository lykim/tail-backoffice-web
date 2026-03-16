import type { ReactNode } from 'react';
import { useAuth } from '@/features/auth/context/AuthContext';
import type { Permission } from '@/types/auth.types';

interface PermissionGateProps {
  permission?: Permission;
  permissions?: Permission[];
  requireAll?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGate({
  permission,
  permissions,
  requireAll = false,
  fallback = null,
  children,
}: PermissionGateProps) {
  const { hasPermission, hasAnyPermission, getAllPermissions } = useAuth();

  const checkPermissions = (): boolean => {
    if (permission) {
      return hasPermission(permission);
    }

    if (permissions && permissions.length > 0) {
      if (requireAll) {
        const userPermissions = getAllPermissions();
        return permissions.every((p) => userPermissions.includes(p));
      }
      return hasAnyPermission(permissions);
    }

    return true;
  };

  if (!checkPermissions()) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
