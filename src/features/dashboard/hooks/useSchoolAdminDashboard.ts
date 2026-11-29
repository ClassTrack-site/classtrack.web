import { useEffect, useState, useCallback } from 'react';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { dashboardService } from '../services/dashboard.service';
import type { DashboardStatsResponse } from '../interfaces/dashboard.types';

export function useSchoolAdminDashboard() {
  const [stats, setStats] = useState<DashboardStatsResponse | null>(null);
  const [todaySessions, setTodaySessions] = useState<SessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const statsData = await dashboardService.getStats();
      const targetDate = statsData.today.date;
      const sessionsData = await sessionsService.getSessions({
        startDate: targetDate,
        endDate: targetDate,
        limit: 15,
      });

      setStats(statsData);
      setTodaySessions(sessionsData.data || []);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar las estadísticas institucionales.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadDashboardData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadDashboardData]);

  return {
    stats,
    todaySessions,
    isLoading,
    error,
    loadDashboardData,
  };
}
