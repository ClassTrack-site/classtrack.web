import { useEffect, useState, useCallback, type FormEvent } from 'react';
import { useAuth } from '@/shared/hooks/useAuth';
import {
  academicService,
  type AcademicGroup,
  type ClassroomItem,
} from '@/features/academic';
import { usersService, type UserItem } from '@/features/users';
import { getApiErrorMessage, type PaginationMeta } from '@/shared/types/api.types';
import { sessionsService } from '../services/sessions.service';
import type { SessionItem } from '../interfaces/sessions.types';

export function useSessionsManagement() {
  const { activeProfile } = useAuth();
  const isSchoolAdmin = activeProfile?.role === 'school_admin';

  const todayIso = new Date().toISOString().slice(0, 10);
  const [startDate, setStartDate] = useState(todayIso);
  const [endDate, setEndDate] = useState(todayIso);
  const [groupId, setGroupId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [groups, setGroups] = useState<AcademicGroup[]>([]);
  const [teachers, setTeachers] = useState<UserItem[]>([]);
  const [classrooms, setClassrooms] = useState<ClassroomItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [genStart, setGenStart] = useState(todayIso);
  const [genEnd, setGenEnd] = useState(todayIso);
  const [genGroupId, setGenGroupId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const [selectedSession, setSelectedSession] = useState<SessionItem | null>(null);
  const [actionTab, setActionTab] = useState<'info' | 'reschedule' | 'cancel' | 'substitute'>('info');
  const [resDate, setResDate] = useState(todayIso);
  const [resStart, setResStart] = useState('08:00');
  const [resEnd, setResEnd] = useState('09:30');
  const [resClassroomId, setResClassroomId] = useState('');
  const [resReason, setResReason] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [substituteTeacherId, setSubstituteTeacherId] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const loadCatalogs = useCallback(async () => {
    try {
      const [grpRes, clsRes, tchRes] = await Promise.all([
        academicService.getGroups({ page: 1, limit: 100 }).catch(() => null),
        academicService.getClassrooms({ page: 1, limit: 100 }).catch(() => null),
        isSchoolAdmin
          ? usersService.getUsers({ role: 'teacher', isActive: true, page: 1, limit: 100 }).catch(() => null)
          : Promise.resolve(null),
      ]);
      setGroups(grpRes?.data || []);
      setClassrooms(clsRes?.data || []);
      setTeachers(tchRes?.data || []);
    } catch {
      // Catálogos auxiliares opcionales
    }
  }, [isSchoolAdmin]);

  const loadSessions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await sessionsService.getSessions({
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        groupId: groupId || undefined,
        teacherId: teacherId || undefined,
        status: statusFilter || undefined,
        page,
        limit: 20,
      });
      setSessions(res.data || []);
      setMeta(res.meta);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudieron cargar las sesiones de clase.'));
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate, groupId, teacherId, statusFilter, page]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadCatalogs();
    });
    return () => {
      cancelled = true;
    };
  }, [loadCatalogs]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadSessions();
    });
    return () => {
      cancelled = true;
    };
  }, [loadSessions]);

  const openSessionModal = async (sessionId: string) => {
    try {
      setModalError(null);
      setActionTab('info');
      const detail = await sessionsService.getSessionById(sessionId);
      setSelectedSession(detail);
      setResDate(String(detail.date).slice(0, 10));
      setResStart(detail.startTime.slice(0, 5));
      setResEnd(detail.endTime.slice(0, 5));
      setResClassroomId(detail.classroomId);
      setResReason('');
      setCancelReason('');
      setSubstituteTeacherId(detail.substituteTeacherId || '');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible obtener el detalle de la sesión.'));
    }
  };

  const handleGenerateSessions = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await sessionsService.generateSessions({
        startDate: genStart,
        endDate: genEnd,
        groupId: genGroupId || undefined,
      });
      setIsGenerateOpen(false);
      showToast(res.message);
      setStartDate(genStart);
      setEndDate(genEnd);
      setPage(1);
      await loadSessions();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'Error al proyectar sesiones de clase.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReschedule = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSession) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await sessionsService.reschedule(selectedSession.id, {
        newDate: resDate,
        newStartTime: resStart,
        newEndTime: resEnd,
        newClassroomId: resClassroomId || undefined,
        reason: resReason.trim(),
      });
      setSelectedSession(null);
      showToast(res.message || 'Sesión reprogramada exitosamente.');
      await loadSessions();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo reprogramar la sesión.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelSession = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSession) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await sessionsService.cancel(selectedSession.id, {
        cancellationReason: cancelReason.trim(),
      });
      setSelectedSession(null);
      showToast(res.message || 'Sesión cancelada.');
      await loadSessions();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo cancelar la sesión.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAssignSubstitute = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSession || !substituteTeacherId) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await sessionsService.assignSubstitute(selectedSession.id, {
        substituteTeacherId,
      });
      setSelectedSession(null);
      showToast(res.message || 'Docente suplente asignado a la sesión.');
      await loadSessions();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo asignar el docente suplente.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSchoolAdmin,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    groupId,
    setGroupId,
    teacherId,
    setTeacherId,
    statusFilter,
    setStatusFilter,
    setPage,
    sessions,
    meta,
    groups,
    teachers,
    classrooms,
    isLoading,
    error,
    toastMsg,
    isGenerateOpen,
    setIsGenerateOpen,
    genStart,
    setGenStart,
    genEnd,
    setGenEnd,
    genGroupId,
    setGenGroupId,
    isSubmitting,
    modalError,
    setModalError,
    selectedSession,
    setSelectedSession,
    actionTab,
    setActionTab,
    resDate,
    setResDate,
    resStart,
    setResStart,
    resEnd,
    setResEnd,
    resClassroomId,
    setResClassroomId,
    resReason,
    setResReason,
    cancelReason,
    setCancelReason,
    substituteTeacherId,
    setSubstituteTeacherId,
    loadSessions,
    openSessionModal,
    handleGenerateSessions,
    handleReschedule,
    handleCancelSession,
    handleAssignSubstitute,
  };
}
