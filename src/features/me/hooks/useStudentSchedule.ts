import { useEffect, useState, useCallback } from 'react';
import { academicService, type CalendarEventItem } from '@/features/academic';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { meService } from '../services/me.service';
import type { MyScheduleItem } from '../interfaces/me.types';

export function useStudentSchedule() {
  const jsDay = new Date().getDay();
  const initialDay = jsDay >= 1 && jsDay <= 6 ? jsDay : 1;

  const [selectedDay, setSelectedDay] = useState<number>(initialDay);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [referenceDate, setReferenceDate] = useState<string>('');
  const [schedules, setSchedules] = useState<MyScheduleItem[]>([]);
  const [todaySessions, setTodaySessions] = useState<SessionItem[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const todayIso = new Date().toISOString().slice(0, 10);

      const [myScheduleRes, sessionsRes, calendarRes] = await Promise.all([
        meService.getMySchedule(),
        sessionsService
          .getSessions({ startDate: todayIso, endDate: todayIso, limit: 20 })
          .catch(() => null),
        academicService.getCalendar({ page: 1, limit: 20 }).catch(() => null),
      ]);

      setGroupId(myScheduleRes.groupId);
      setReferenceDate(myScheduleRes.date);
      setSchedules(myScheduleRes.schedules || []);
      setTodaySessions(sessionsRes?.data || []);
      setCalendarEvents(calendarRes?.data || []);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar tu horario académico.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadData]);

  const daySchedules = schedules.filter((s) => s.dayOfWeek === selectedDay);
  const primaryGroupName = schedules[0]?.groupName;

  return {
    selectedDay,
    setSelectedDay,
    groupId,
    referenceDate,
    daySchedules,
    primaryGroupName,
    todaySessions,
    calendarEvents,
    isLoading,
    error,
    loadData,
  };
}
