import { useState, useEffect, useCallback } from 'react';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage, type PaginationMeta } from '@/shared/types/api.types';
import { attendanceService } from '../services/attendance.service';
import type {
  AttendanceAuditLog,
  SessionAttendanceResponse,
  StudentAttendanceItem,
} from '../interfaces/attendance.types';

export function useAttendanceSheet(sessionId: string | undefined) {
  const { activeProfile } = useAuth();

  const [tab, setTab] = useState<'sheet' | 'audit'>('sheet');
  const [session, setSession] = useState<SessionItem | null>(null);
  const [data, setData] = useState<SessionAttendanceResponse | null>(null);
  const [students, setStudents] = useState<StudentAttendanceItem[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentAttendanceItem | null>(null);
  const [remarksInput, setRemarksInput] = useState('');
  const [auditReason, setAuditReason] = useState('');

  const [auditLogs, setAuditLogs] = useState<AttendanceAuditLog[]>([]);
  const [auditMeta, setAuditMeta] = useState<PaginationMeta | null>(null);
  const [auditPage, setAuditPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const isAdmin = activeProfile?.role === 'school_admin';
  const canAssignExcused =
    isAdmin || (Boolean(session?.directorId) && session?.directorId === activeProfile?.userId);

  const loadData = useCallback(async () => {
    if (!sessionId) return;
    try {
      setIsLoading(true);
      setError(null);
      const [sessionInfo, attendanceData, auditRes] = await Promise.all([
        sessionsService.getSessionById(sessionId).catch(() => null),
        attendanceService.getSessionAttendance(sessionId),
        attendanceService.getSessionAudit(sessionId, { page: auditPage, limit: 20 }).catch(() => null),
      ]);
      setSession(sessionInfo);
      setData(attendanceData);
      setStudents(attendanceData.students || []);
      setAuditLogs(auditRes?.data || []);
      setAuditMeta(auditRes?.meta || null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Error al conectar con el servidor.'));
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, auditPage]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadData]);

  const updateStudentStatus = (
    studentId: string,
    status: 'present' | 'late' | 'absent' | 'excused',
    remarks?: string,
  ) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.studentId === studentId
          ? { ...s, status, remarks: remarks !== undefined ? remarks : s.remarks }
          : s,
      ),
    );
    setSelectedStudent((prev) =>
      prev && prev.studentId === studentId
        ? { ...prev, status, remarks: remarks !== undefined ? remarks : prev.remarks }
        : prev,
    );
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, status: 'present' })));
  };

  const handleSave = async () => {
    if (!sessionId) return;
    try {
      setIsSaving(true);
      setError(null);
      setWarningMsg(null);

      const records = students.map((s) => ({
        studentId: s.studentId,
        status: (s.status === 'unregistered' ? 'present' : s.status) as
          | 'present'
          | 'late'
          | 'absent'
          | 'excused',
        remarks: s.remarks || undefined,
      }));

      const res = await attendanceService.saveSessionAttendance(sessionId, {
        records,
        reason: auditReason.trim() || undefined,
      });

      if (res.warning) {
        setWarningMsg(res.warning);
      }
      setSuccessMsg(res.message || 'Asistencia guardada exitosamente.');
      await loadData();
      setTimeout(() => {
        setSuccessMsg(null);
      }, 3500);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo guardar la asistencia.'));
    } finally {
      setIsSaving(false);
    }
  };

  const counts = {
    present: students.filter((s) => s.status === 'present').length,
    late: students.filter((s) => s.status === 'late').length,
    absent: students.filter((s) => s.status === 'absent').length,
    excused: students.filter((s) => s.status === 'excused').length,
    unregistered: students.filter((s) => s.status === 'unregistered').length,
  };

  return {
    tab,
    setTab,
    session,
    data,
    students,
    selectedStudent,
    setSelectedStudent,
    remarksInput,
    setRemarksInput,
    auditReason,
    setAuditReason,
    auditLogs,
    auditMeta,
    setAuditPage,
    isLoading,
    isSaving,
    error,
    warningMsg,
    successMsg,
    isAdmin,
    canAssignExcused,
    counts,
    updateStudentStatus,
    markAllPresent,
    handleSave,
  };
}
