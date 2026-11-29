import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { usersService, type UserItem } from '@/features/users';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { academicService } from '../services/academic.service';
import type {
  AcademicGroup,
  AcademicPeriodItem,
  CalendarEventItem,
  CalendarEventType,
  ClassroomItem,
  SubjectItem,
} from '../interfaces/academic.types';
import type { GroupFormState } from '../components/CreateGroupSheet';
import type { SubjectFormState } from '../components/SubjectFormSheet';
import type { ClassroomFormState } from '../components/ClassroomFormSheet';
import type { PeriodFormState } from '../components/CreatePeriodSheet';
import type { CalendarEventFormState } from '../components/CalendarEventSheet';

export type AcademicTab = 'groups' | 'subjects' | 'classrooms' | 'periods' | 'calendar';

export function useAcademicStructure() {
  const currentYear = new Date().getFullYear();
  const [tab, setTab] = useState<AcademicTab>('groups');

  const [groups, setGroups] = useState<AcademicGroup[]>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [classrooms, setClassrooms] = useState<ClassroomItem[]>([]);
  const [periods, setPeriods] = useState<AcademicPeriodItem[]>([]);
  const [calendar, setCalendar] = useState<CalendarEventItem[]>([]);
  const [teachers, setTeachers] = useState<UserItem[]>([]);
  const [students, setStudents] = useState<UserItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [isYearCloseOpen, setIsYearCloseOpen] = useState(false);

  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [groupForm, setGroupForm] = useState<GroupFormState>({
    name: '',
    grade: '',
    schoolYear: currentYear,
    directorId: '',
  });

  const [editingSubject, setEditingSubject] = useState<SubjectItem | 'new' | null>(null);
  const [subjectForm, setSubjectForm] = useState<SubjectFormState>({
    name: '',
    code: '',
    description: '',
  });

  const [editingClassroom, setEditingClassroom] = useState<ClassroomItem | 'new' | null>(null);
  const [classroomForm, setClassroomForm] = useState<ClassroomFormState>({
    name: '',
    code: '',
    capacity: 35,
  });

  const [isCreatePeriodOpen, setIsCreatePeriodOpen] = useState(false);
  const [periodForm, setPeriodForm] = useState<PeriodFormState>({
    name: '',
    schoolYear: currentYear,
    startDate: `${currentYear}-02-01`,
    endDate: `${currentYear}-04-15`,
  });

  const [editingEvent, setEditingEvent] = useState<CalendarEventItem | 'new' | null>(null);
  const [eventForm, setEventForm] = useState<CalendarEventFormState>({
    name: '',
    type: 'holiday',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date().toISOString().slice(0, 10),
    isNonTeachingDay: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 5000);
  };

  const loadAcademicData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [grpRes, subRes, clsRes, perRes, calRes, tchRes, stuRes] = await Promise.all([
        academicService.getGroups({ page: 1, limit: 100 }),
        academicService.getSubjects({ page: 1, limit: 100 }),
        academicService.getClassrooms({ page: 1, limit: 100 }),
        academicService.getPeriods({ page: 1, limit: 100 }),
        academicService.getCalendar({ page: 1, limit: 100 }),
        usersService.getUsers({ role: 'teacher', isActive: true, page: 1, limit: 100 }),
        usersService.getUsers({ role: 'student', isActive: true, page: 1, limit: 100 }),
      ]);
      setGroups(grpRes.data || []);
      setSubjects(subRes.data || []);
      setClassrooms(clsRes.data || []);
      setPeriods(perRes.data || []);
      setCalendar(calRes.data || []);
      setTeachers(tchRes.data || []);
      setStudents(stuRes.data || []);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar los datos académicos del colegio.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadAcademicData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadAcademicData]);

  const handleOpenAddButton = () => {
    setModalError(null);
    if (tab === 'groups') {
      setGroupForm({ name: '', grade: '', schoolYear: currentYear, directorId: '' });
      setIsCreateGroupOpen(true);
    } else if (tab === 'subjects') {
      setSubjectForm({ name: '', code: '', description: '' });
      setEditingSubject('new');
    } else if (tab === 'classrooms') {
      setClassroomForm({ name: '', code: '', capacity: 35 });
      setEditingClassroom('new');
    } else if (tab === 'periods') {
      setPeriodForm({
        name: '',
        schoolYear: currentYear,
        startDate: `${currentYear}-02-01`,
        endDate: `${currentYear}-04-15`,
      });
      setIsCreatePeriodOpen(true);
    } else {
      const today = new Date().toISOString().slice(0, 10);
      setEventForm({
        name: '',
        type: 'holiday',
        startDate: today,
        endDate: today,
        isNonTeachingDay: true,
      });
      setEditingEvent('new');
    }
  };

  const handleSaveGroup = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setModalError(null);
      await academicService.createGroup({
        name: groupForm.name.trim(),
        grade: groupForm.grade.trim(),
        schoolYear: Number(groupForm.schoolYear),
        directorId: groupForm.directorId,
      });
      setIsCreateGroupOpen(false);
      showToast('Grupo académico creado exitosamente.');
      await loadAcademicData();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo crear el grupo.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveSubject = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingSubject) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const payload = {
        name: subjectForm.name.trim(),
        code: subjectForm.code.trim().toUpperCase(),
        description: subjectForm.description.trim() || undefined,
      };
      if (editingSubject === 'new') {
        await academicService.createSubject(payload);
        showToast('Materia creada correctamente.');
      } else {
        await academicService.updateSubject(editingSubject.id, payload);
        showToast('Materia actualizada correctamente.');
      }
      setEditingSubject(null);
      await loadAcademicData();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo guardar la materia.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveClassroom = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingClassroom) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const payload = {
        name: classroomForm.name.trim(),
        code: classroomForm.code.trim().toUpperCase(),
        capacity: Number(classroomForm.capacity),
      };
      if (editingClassroom === 'new') {
        await academicService.createClassroom(payload);
        showToast('Aula registrada correctamente.');
      } else {
        await academicService.updateClassroom(editingClassroom.id, payload);
        showToast('Aula actualizada correctamente.');
      }
      setEditingClassroom(null);
      await loadAcademicData();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo guardar el aula.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSavePeriod = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setModalError(null);
      await academicService.createPeriod({
        name: periodForm.name.trim(),
        schoolYear: Number(periodForm.schoolYear),
        startDate: periodForm.startDate,
        endDate: periodForm.endDate,
      });
      setIsCreatePeriodOpen(false);
      showToast('Periodo académico creado.');
      await loadAcademicData();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo crear el periodo académico.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveCalendarEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    try {
      setIsSubmitting(true);
      setModalError(null);
      const saved =
        editingEvent === 'new'
          ? await academicService.createCalendarEvent(eventForm)
          : await academicService.updateCalendarEvent(editingEvent.id, eventForm);

      const cancelledNotice =
        saved.cancelledSessionsCount && saved.cancelledSessionsCount > 0
          ? ` Se cancelaron automáticamente ${saved.cancelledSessionsCount} sesión(es) en días no lectivos.`
          : '';
      showToast(`Evento "${saved.name}" guardado.${cancelledNotice}`);
      setEditingEvent(null);
      await loadAcademicData();
    } catch (err: unknown) {
      setModalError(getApiErrorMessage(err, 'No se pudo guardar el evento del calendario.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCalendarEvent = async (ev: CalendarEventItem) => {
    try {
      const res = await academicService.deleteCalendarEvent(ev.id);
      showToast(res.message);
      await loadAcademicData();
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo eliminar el evento.'));
    }
  };

  const openEditSubject = (s: SubjectItem) => {
    setModalError(null);
    setSubjectForm({ name: s.name, code: s.code, description: s.description || '' });
    setEditingSubject(s);
  };

  const openEditClassroom = (c: ClassroomItem) => {
    setModalError(null);
    setClassroomForm({ name: c.name, code: c.code, capacity: c.capacity });
    setEditingClassroom(c);
  };

  const openEditEvent = (ev: CalendarEventItem) => {
    setModalError(null);
    setEventForm({
      name: ev.name,
      type: ev.type as CalendarEventType,
      startDate: String(ev.startDate).slice(0, 10),
      endDate: String(ev.endDate).slice(0, 10),
      isNonTeachingDay: ev.isNonTeachingDay,
    });
    setEditingEvent(ev);
  };

  return {
    tab,
    setTab,
    groups,
    subjects,
    classrooms,
    periods,
    calendar,
    teachers,
    students,
    isLoading,
    error,
    toastMsg,
    showToast,
    selectedGroupId,
    setSelectedGroupId,
    isYearCloseOpen,
    setIsYearCloseOpen,
    isCreateGroupOpen,
    setIsCreateGroupOpen,
    groupForm,
    setGroupForm,
    editingSubject,
    setEditingSubject,
    subjectForm,
    setSubjectForm,
    editingClassroom,
    setEditingClassroom,
    classroomForm,
    setClassroomForm,
    isCreatePeriodOpen,
    setIsCreatePeriodOpen,
    periodForm,
    setPeriodForm,
    editingEvent,
    setEditingEvent,
    eventForm,
    setEventForm,
    isSubmitting,
    modalError,
    loadAcademicData,
    handleOpenAddButton,
    handleSaveGroup,
    handleSaveSubject,
    handleSaveClassroom,
    handleSavePeriod,
    handleSaveCalendarEvent,
    handleDeleteCalendarEvent,
    openEditSubject,
    openEditClassroom,
    openEditEvent,
  };
}
