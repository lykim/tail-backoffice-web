import { useMutation, useQueryClient } from '@tanstack/react-query';
import { playerKeys, playersApi } from '@/api/players.api';

import type { ChangePlayerStatusRequest } from '@/types/player.types';

interface ChangeStatusParams {
  playerId: string;
  request: ChangePlayerStatusRequest;
}

export function useChangePlayerStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ playerId, request }: ChangeStatusParams) =>
      playersApi.changeStatus(playerId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playerKeys.all });
    },
  });
}
