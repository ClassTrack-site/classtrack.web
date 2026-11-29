import { apiClient } from '@/shared/services/api/apiClient';

export interface HealthReadyResponse {
  status: 'ok' | 'degraded';
  timestamp: string;
  uptimeSeconds: number;
  totalLatencyMs: number;
  database: {
    status: string;
    latencyMs: number;
    error?: string;
  };
  integrations: {
    n8nConfigured: boolean;
  };
  cronWorker: {
    cronEnabled: boolean;
    lastRunAt: string | null;
    lastDurationMs: number | null;
    lastStatus: string;
    lastResult: Record<string, unknown> | null;
    lastError: string | null;
  };
  memory: {
    rssMb: number;
    heapUsedMb: number;
    heapTotalMb: number;
  };
  environment: string;
}

export const healthService = {
  async getReady(): Promise<HealthReadyResponse> {
    const response = await apiClient.get<HealthReadyResponse>('/health/ready');
    return response.data;
  },
};
