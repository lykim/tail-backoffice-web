import { useMutation, useQueryClient } from '@tanstack/react-query';
import { playerKeys, playersApi } from '@/api/players.api';

import type { CreatePlayerRequest } from '@/types/player.types';

export function useCreatePlayer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePlayerRequest) => playersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playerKeys.all });
    },
  });
}
