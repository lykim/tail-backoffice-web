import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authApi } from '@/api/auth.api';
import { useAuth } from '@/features/auth/context/AuthContext';

import type { LoginRequest, Membership, Permission } from '@/types/auth.types';

function normalizePermission(raw: string): Permission {
  const lower = raw.toLowerCase();
  const dotIndex = lower.indexOf('_');
  if (dotIndex === -1) return lower as Permission;
  return `${lower.slice(0, dotIndex)}.${lower.slice(dotIndex + 1)}` as Permission;
}

function normalizeMemberships(memberships: Membership[]): Membership[] {
  return memberships.map((m) => ({
    ...m,
    permissions: m.permissions.map(normalizePermission),
  }));
}

export function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (response) => {
      const normalized = normalizeMemberships(response.memberships);
      login(response.accessToken, normalized);
      navigate({ to: '/' });
    },
  });
}
