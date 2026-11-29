import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse, PaginationParams } from '@/shared/types/api.types';
import type {
  SchoolItem,
  CreateSchoolPayload,
  CreateInitialAdminPayload,
  CreateInitialAdminResponse,
} from '../interfaces/schools.types';

export const schoolsService = {
  async getSchools(params?: PaginationParams): Promise<PaginatedResponse<SchoolItem>> {
    const response = await apiClient.get<PaginatedResponse<SchoolItem>>('/schools', { params });
    return response.data;
  },

  async getSchoolById(id: string): Promise<SchoolItem> {
    const response = await apiClient.get<SchoolItem>(`/schools/${id}`);
    return response.data;
  },

  async createSchool(payload: CreateSchoolPayload): Promise<SchoolItem> {
    const response = await apiClient.post<SchoolItem>('/schools', payload);
    return response.data;
  },

  async createInitialAdmin(
    schoolId: string,
    payload: CreateInitialAdminPayload,
  ): Promise<CreateInitialAdminResponse> {
    const response = await apiClient.post<CreateInitialAdminResponse>(
      `/schools/${schoolId}/initial-admin`,
      payload,
    );
    return response.data;
  },
};
