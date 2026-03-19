export type PlayerStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface Player {
  playerId: string;
  username: string;
  code: string;
  displayName: string;
  registeredOrganizationId: string;
  status: PlayerStatus;
}

export interface CreatePlayerRequest {
  username: string;
  code: string;
  displayName: string;
  registeredOrganizationId: string;
  parentAgentOrganizationId?: string | null;
}

export interface CreatePlayerResponse {
  playerId: string;
  username: string;
  code: string;
  displayName: string;
  registeredOrganizationId: string;
  parentAgentOrganizationId: string | null;
  status: string;
}

export interface ChangePlayerStatusRequest {
  status: PlayerStatus;
}

export interface ChangePlayerStatusResponse {
  playerId: string;
  displayName: string;
  status: PlayerStatus;
}

export interface UpdatePlayerOperationalDataRequest {
  displayName: string;
}

export interface UpdatePlayerOperationalDataResponse {
  playerId: string;
  username: string;
  code: string;
  displayName: string;
  status: string;
}
