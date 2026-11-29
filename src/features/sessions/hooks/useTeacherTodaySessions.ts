import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { sessionsService } from '../services/sessions.service';
import type { SessionItem } from '../interfaces/sessions.types';

export function useTeacherTodaySessions() {
  const { activeProfile } = useAuth();
  const [rangeMode, setRangeMode] = useState<'today' | 'window72h'>('today');
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const todayIso = new Date().toISOString().slice(0, 10);
      const floor72h = new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10);

      const res = await sessionsService.getSessions({
        startDate: rangeMode === 'today' ? todayIso : floor72h,
        endDate: todayIso,
        limit: 50,
      });
      setSessions(res.data || []);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar tus clases programadas.'));
    } finally {
      setIsLoading(false);
    }
  }, [rangeMode]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void fetchSessions();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchSessions]);

  const activeSession =
    sessions.find((s) => s.status !== 'cancelled' && s.status !== 'rescheduled') || null;
  const remainingSessions = activeSession
    ? sessions.filter((s) => s.id !== activeSession.id)
    : sessions;

  return {
    activeProfile,
    rangeMode,
    setRangeMode,
    sessions,
    activeSession,
    remainingSessions,
    isLoading,
    error,
    fetchSessions,
  };
}
