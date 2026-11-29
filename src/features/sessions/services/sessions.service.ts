import { apiClient } from '@/shared/services/api/apiClient';
import type {
  AssignSubstitutePayload,
  CancelSessionPayload,
  GenerateSessionsPayload,
  GenerateSessionsResponse,
  QuerySessionParams,
  RescheduleSessionPayload,
  SessionItem,
  SessionListResponse,
} from '../interfaces/sessions.types';

export const sessionsService = {
  async generateSessions(dto: GenerateSessionsPayload): Promise<GenerateSessionsResponse> {
    const response = await apiClient.post<GenerateSessionsResponse>('/sessions/generate', dto);
    return response.data;
  },

  async getSessions(params?: QuerySessionParams): Promise<SessionListResponse> {
    const response = await apiClient.get<SessionListResponse>('/sessions', { params });
    return response.data;
  },

  async getSessionById(id: string): Promise<SessionItem> {
    const response = await apiClient.get<SessionItem>(`/sessions/${id}`);
    return response.data;
  },

  async reschedule(
    id: string,
    dto: RescheduleSessionPayload,
  ): Promise<{ message: string; newSession?: SessionItem }> {
    const response = await apiClient.post(`/sessions/${id}/reschedule`, dto);
    return response.data;
  },

  async cancel(id: string, dto: CancelSessionPayload): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>(`/sessions/${id}/cancel`, dto);
    return response.data;
  },

  async assignSubstitute(
    id: string,
    dto: AssignSubstitutePayload,
  ): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>(`/sessions/${id}/substitute`, dto);
    return response.data;
  },
};
