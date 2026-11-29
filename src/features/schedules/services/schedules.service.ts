import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse } from '@/shared/types/api.types';
import type {
  CreateSchedulePayload,
  QueryScheduleParams,
  ScheduleItem,
} from '../interfaces/schedules.types';

export const schedulesService = {
  async getSchedules(params?: QueryScheduleParams): Promise<PaginatedResponse<ScheduleItem>> {
    const response = await apiClient.get<PaginatedResponse<ScheduleItem>>('/schedules', { params });
    return response.data;
  },

  async createSchedule(
    dto: CreateSchedulePayload,
  ): Promise<ScheduleItem & { message?: string }> {
    const response = await apiClient.post<ScheduleItem & { message?: string }>('/schedules', dto);
    return response.data;
  },

  async deleteSchedule(id: string): Promise<{ id: string; message: string }> {
    const response = await apiClient.delete<{ id: string; message: string }>(`/schedules/${id}`);
    return response.data;
  },
};
