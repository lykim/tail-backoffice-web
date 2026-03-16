export type OrganizationType = 'PLATFORM' | 'MERCHANT' | 'AGENT';
export type OrganizationStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface Organization {
  id: string;
  type: OrganizationType;
  parentId: string | null;
  name: string;
  code: string;
  status: OrganizationStatus;
}

export interface CreateMerchantRequest {
  name: string;
  code: string;
}

export interface CreateMerchantResponse {
  organizationId: string;
}
