import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authApi } from '@/api/auth.api';
import { useAuth } from '@/features/auth/context/AuthContext';

import type { LoginRequest } from '@/types/auth.types';

export function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (response) => {
      login(response.accessToken, response.memberships);
      navigate({ to: '/' });
    },
  });
}
