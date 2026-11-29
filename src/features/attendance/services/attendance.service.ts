import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse, PaginationParams } from '@/shared/types/api.types';
import type {
  AttendanceAuditLog,
  SaveSessionAttendancePayload,
  SaveSessionAttendanceResponse,
  SessionAttendanceResponse,
} from '../interfaces/attendance.types';

export const attendanceService = {
  async getSessionAttendance(sessionId: string): Promise<SessionAttendanceResponse> {
    const response = await apiClient.get<SessionAttendanceResponse>(`/attendance/session/${sessionId}`);
    return response.data;
  },

  async saveSessionAttendance(
    sessionId: string,
    payload: SaveSessionAttendancePayload,
  ): Promise<SaveSessionAttendanceResponse> {
    const response = await apiClient.post<SaveSessionAttendanceResponse>(
      `/attendance/session/${sessionId}`,
      payload,
    );
    return response.data;
  },

  async getSessionAudit(
    sessionId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResponse<AttendanceAuditLog>> {
    const response = await apiClient.get<PaginatedResponse<AttendanceAuditLog>>(
      `/attendance/session/${sessionId}/audit`,
      { params },
    );
    return response.data;
  },
};
