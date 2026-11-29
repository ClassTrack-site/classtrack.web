import type { PaginatedResponse } from '@/shared/types/api.types';

export type DocumentType = 'CC' | 'TI' | 'CE' | 'PA';

export type TenantUserRole = 'school_admin' | 'teacher' | 'student';

export interface UserItem {
  id: string;
  identityId: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  documentType: DocumentType | string;
  role: 'school_admin' | 'group_director' | 'teacher' | 'student';
  isGroupDirector: boolean;
  phone?: string | null;
  address?: string | null;
  guardianEmail?: string | null;
  guardianPhone?: string | null;
  isActive: boolean;
  isIdentityActive: boolean;
  createdAt: string;
}

export type UserListResponse = PaginatedResponse<UserItem>;

export interface QueryUserParams {
  role?: TenantUserRole | string;
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface CreateUserPayload {
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  documentType?: DocumentType;
  role: TenantUserRole;
  phone?: string;
  address?: string;
  guardianEmail?: string;
  guardianPhone?: string;
}

export interface CreateUserResponse {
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

export interface UpdateUserPayload {
  email?: string;
  firstName?: string;
  lastName?: string;
  documentNumber?: string;
  documentType?: DocumentType;
  phone?: string;
  address?: string;
  guardianEmail?: string;
  guardianPhone?: string;
}

export interface RetireUserPayload {
  reason?: string;
  cancelFutureSessions?: boolean;
}
