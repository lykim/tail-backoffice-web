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

export interface OrganizationNode extends Organization {
  children: OrganizationNode[];
}

export interface ViewOrganizationsResponse {
  organizations: Organization[];
}

export interface ViewOrganizationHierarchyResponse {
  nodes: OrganizationNode[];
}

export interface CreateMerchantRequest {
  name: string;
  code: string;
}

export interface CreateMerchantResponse {
  organizationId: string;
}

export interface CreateAgentRequest {
  name: string;
  code: string;
  parentOrganizationId: string;
}

export interface CreateAgentResponse {
  organizationId: string;
}

export interface ChangeOrganizationStatusRequest {
  status: OrganizationStatus;
}

export interface ChangeOrganizationStatusResponse {
  organizationId: string;
  status: OrganizationStatus;
}
