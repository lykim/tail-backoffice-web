import { useMutation, useQueryClient } from '@tanstack/react-query';
import { playerKeys, playersApi } from '@/api/players.api';

import type { UpdatePlayerOperationalDataRequest } from '@/types/player.types';

interface UpdateParams {
  playerId: string;
  request: UpdatePlayerOperationalDataRequest;
}

export function useUpdatePlayerOperationalData() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ playerId, request }: UpdateParams) =>
      playersApi.updateOperationalData(playerId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playerKeys.all });
    },
  });
}
