import { useEffect, useState, useCallback } from 'react';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { academicService, type CalendarEventItem } from '@/features/academic';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { dashboardService } from '../services/dashboard.service';
import type { DashboardStatsResponse } from '../interfaces/dashboard.types';

export function useSchoolAdminDashboard() {
  const [stats, setStats] = useState<DashboardStatsResponse | null>(null);
  const [todaySessions, setTodaySessions] = useState<SessionItem[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<CalendarEventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const statsData = await dashboardService.getStats();
      const targetDate = statsData.today.date;

      const [sessionsData, calendarData] = await Promise.all([
        sessionsService.getSessions({
          startDate: targetDate,
          endDate: targetDate,
          limit: 10,
        }),
        academicService.getCalendar({ page: 1, limit: 20 }).catch(() => ({ data: [] })),
      ]);

      const nextEvents = (calendarData.data || [])
        .filter((ev) => ev.endDate >= targetDate)
        .sort((a, b) => a.startDate.localeCompare(b.startDate))
        .slice(0, 4);

      setStats(statsData);
      setTodaySessions(sessionsData.data || []);
      setUpcomingEvents(nextEvents);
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
    upcomingEvents,
    isLoading,
    error,
    loadDashboardData,
  };
}
