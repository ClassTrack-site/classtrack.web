import { useEffect, useState, useCallback, type FormEvent } from 'react';
import { academicService, type SubjectItem } from '@/features/academic';
import { getApiErrorMessage, type PaginationMeta } from '@/shared/types/api.types';
import { meService } from '../services/me.service';
import type { MyAttendanceRecord, MyAttendanceSummary } from '../interfaces/me.types';

export function useStudentAttendance() {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [subjectId, setSubjectId] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [summary, setSummary] = useState<MyAttendanceSummary | null>(null);
  const [records, setRecords] = useState<MyAttendanceRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSubjects = useCallback(async () => {
    try {
      const res = await academicService.getSubjects({ page: 1, limit: 100 });
      setSubjects(res.data || []);
    } catch {
      // Silencioso: filtro por materia es opcional
    }
  }, []);

  const loadAttendance = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await meService.getMyAttendance({
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        subjectId: subjectId || undefined,
        page,
        limit: 15,
      });
      setSummary(res.summary);
      setRecords(res.data || []);
      setMeta(res.meta);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible consultar tu historial de asistencia.'));
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate, subjectId, page]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadSubjects();
    });
    return () => {
      cancelled = true;
    };
  }, [loadSubjects]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadAttendance();
    });
    return () => {
      cancelled = true;
    };
  }, [loadAttendance]);

  const handleApplyFilters = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    void loadAttendance();
  };

  return {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    subjectId,
    setSubjectId,
    setPage,
    subjects,
    summary,
    records,
    meta,
    isLoading,
    error,
    handleApplyFilters,
  };
}
