import { apiClient } from '@/shared/services/api/apiClient';

export interface NotificationDispatchResult {
  totalProcessed: number;
  sent: number;
  cancelled: number;
  failed: number;
  expired?: number;
}

export interface RetryFailedNotificationsResponse {
  requeued: number;
  dispatchResult: NotificationDispatchResult;
}

export const notificationsService = {
  async processPending(): Promise<NotificationDispatchResult> {
    const response = await apiClient.post<NotificationDispatchResult>('/notifications/process-pending');
    return response.data;
  },

  async retryFailed(): Promise<RetryFailedNotificationsResponse> {
    const response = await apiClient.post<RetryFailedNotificationsResponse>('/notifications/retry-failed');
    return response.data;
  },
};
