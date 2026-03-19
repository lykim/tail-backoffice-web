export type UserStatus = 'ACTIVE' | 'DISABLED';

export interface CreateBackofficeUserRequest {
  username: string;
  password: string;
  status: UserStatus;
}

export interface CreateBackofficeUserResponse {
  userId: string;
  username: string;
  status: UserStatus;
}
