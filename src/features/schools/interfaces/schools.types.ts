export interface SchoolItem {
  id: string;
  name: string;
  code: string;
  slug: string;
  schemaName: string;
  timezone: string;
  isActive: boolean;
  contactEmail?: string | null;
  phone?: string | null;
  address?: string | null;
  createdAt: string;
}

export interface CreateSchoolPayload {
  name: string;
  code: string;
  slug: string;
  timezone?: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  isActive?: boolean;
}

export interface CreateInitialAdminPayload {
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  documentType?: 'CC' | 'TI' | 'CE' | 'PA';
  phone?: string;
  address?: string;
}

export interface CreateInitialAdminResponse {
  id: string;
  identityId: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  documentType: string;
  role: string;
  schoolId: string;
  schoolName: string;
  activationToken?: string;
  activationExpiresAt: string;
  message: string;
}
