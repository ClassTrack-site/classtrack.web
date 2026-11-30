import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { useAuth } from '@/shared/hooks/useAuth';
import {
  academicService,
  type AcademicGroup,
  type CalendarEventItem,
  type ClassroomItem,
  type TeacherAssignmentItem,
} from '@/features/academic';
import { usersService, type UserItem } from '@/features/users';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { schedulesService } from '../services/schedules.service';
import type { ScheduleItem } from '../interfaces/schedules.types';

export interface ScheduleCreateForm {
  teacherAssignmentId: string;
  classroomId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  validFrom: string;
  validTo: string;
}

export function useSchedulesMatrix() {
  const { activeProfile } = useAuth();
  const isSchoolAdmin = activeProfile?.role === 'school_admin';

  const todayDay = new Date().getDay();
  const [dayNumber, setDayNumber] = useState<number>(todayDay >= 1 && todayDay <= 5 ? todayDay : 1);
  const [groupFilter, setGroupFilter] = useState('');
  const [classroomFilter, setClassroomFilter] = useState('');
  const [teacherFilter, setTeacherFilter] = useState('');

  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [groups, setGroups] = useState<AcademicGroup[]>([]);
  const [classrooms, setClassrooms] = useState<ClassroomItem[]>([]);
  const [teachers, setTeachers] = useState<UserItem[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedGroupForCreate, setSelectedGroupForCreate] = useState('');
  const [groupAssignments, setGroupAssignments] = useState<TeacherAssignmentItem[]>([]);
  const [isLoadingAssignments, setIsLoadingAssignments] = useState(false);
  const [createForm, setCreateForm] = useState<ScheduleCreateForm>({
    teacherAssignmentId: '',
    classroomId: '',
    dayOfWeek: 1,
    startTime: '07:00',
    endTime: '08:30',
    validFrom: new Date().toISOString().slice(0, 10),
    validTo: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 5000);
  };

  const loadCatalogs = useCallback(async () => {
    const [grpRes, clsRes, tchRes, calRes] = await Promise.all([
      academicService.getGroups({ page: 1, limit: 100 }).catch(() => null),
      academicService.getClassrooms({ page: 1, limit: 100 }).catch(() => null),
      isSchoolAdmin
        ? usersService.getUsers({ role: 'teacher', isActive: true, page: 1, limit: 100 }).catch(() => null)
        : Promise.resolve(null),
      academicService.getCalendar({ page: 1, limit: 50 }).catch(() => null),
    ]);
    const loadedGroups = grpRes?.data || [];
    setGroups(loadedGroups);
    setClassrooms(clsRes?.data || []);
    setTeachers(tchRes?.data || []);
    setCalendarEvents(calRes?.data || []);
    if (loadedGroups.length > 0) {
      setGroupFilter((prev) => prev || loadedGroups[0].id);
    }
  }, [isSchoolAdmin]);

  const fetchSchedules = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await schedulesService.getSchedules({
        groupId: groupFilter || undefined,
        classroomId: classroomFilter || undefined,
        teacherId: teacherFilter || undefined,
        page: 1,
        limit: 100,
      });
      setSchedules(res.data || []);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar los horarios semanales.'));
    } finally {
      setIsLoading(false);
    }
  }, [groupFilter, classroomFilter, teacherFilter]);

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
      if (!cancelled) void fetchSchedules();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchSchedules]);

  const handleGroupChangeForCreate = async (nextGroupId: string) => {
    setSelectedGroupForCreate(nextGroupId);
    setCreateForm((f) => ({ ...f, teacherAssignmentId: '' }));
    if (!nextGroupId) {
      setGroupAssignments([]);
      return;
    }
    try {
      setIsLoadingAssignments(true);
      const res = await academicService.getTeacherAssignmentsByGroup(nextGroupId, {
        page: 1,
        limit: 100,
      });
      setGroupAssignments(res.data || []);
    } catch {
      setGroupAssignments([]);
    } finally {
      setIsLoadingAssignments(false);
    }
  };

  const handleOpenCreate = () => {
    setModalError(null);
    setSelectedGroupForCreate(groupFilter || '');
    setCreateForm((f) => ({
      ...f,
      dayOfWeek: dayNumber,
      teacherAssignmentId: '',
      classroomId: classroomFilter || '',
    }));
    if (groupFilter) void handleGroupChangeForCreate(groupFilter);
    else setGroupAssignments([]);
    setIsCreateOpen(true);
  };

  const handleCreateSchedule = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setModalError(null);
      const res = await schedulesService.createSchedule({
        teacherAssignmentId: createForm.teacherAssignmentId,
        classroomId: createForm.classroomId,
        dayOfWeek: Number(createForm.dayOfWeek),
        startTime: createForm.startTime,
        endTime: createForm.endTime,
        validFrom: createForm.validFrom,
        validTo: createForm.validTo || undefined,
      });
      setIsCreateOpen(false);
      showToast(res.message || 'Franja horaria creada exitosamente.');
      setDayNumber(Number(createForm.dayOfWeek));
      await fetchSchedules();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'Conflicto o error creando la franja horaria.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSchedule = async (schedule: ScheduleItem) => {
    try {
      const res = await schedulesService.deleteSchedule(schedule.id);
      showToast(res.message);
      await fetchSchedules();
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible desactivar el horario.'));
    }
  };

  return {
    isSchoolAdmin,
    dayNumber,
    setDayNumber,
    groupFilter,
    setGroupFilter,
    classroomFilter,
    setClassroomFilter,
    teacherFilter,
    setTeacherFilter,
    schedules,
    groups,
    classrooms,
    teachers,
    calendarEvents,
    isLoading,
    error,
    toastMsg,
    isCreateOpen,
    setIsCreateOpen,
    selectedGroupForCreate,
    groupAssignments,
    isLoadingAssignments,
    createForm,
    setCreateForm,
    isSubmitting,
    modalError,
    fetchSchedules,
    handleGroupChangeForCreate,
    handleOpenCreate,
    handleCreateSchedule,
    handleDeleteSchedule,
  };
}
