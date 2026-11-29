import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { academicService } from '../services/academic.service';
import type {
  AcademicGroup,
  GroupEnrollmentItem,
  TeacherAssignmentItem,
} from '../interfaces/academic.types';

export function useGroupDetail(groupId: string | null, onUpdated: () => Promise<void>) {
  const [tab, setTab] = useState<'overview' | 'assignments' | 'students'>('overview');
  const [group, setGroup] = useState<AcademicGroup | null>(null);
  const [assignments, setAssignments] = useState<TeacherAssignmentItem[]>([]);
  const [enrollments, setEnrollments] = useState<GroupEnrollmentItem[]>([]);
  const [enrollmentDate, setEnrollmentDate] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'warn' | 'err'; text: string } | null>(
    null,
  );

  // Edit group / director
  const [editName, setEditName] = useState('');
  const [editGrade, setEditGrade] = useState('');
  const [editYear, setEditYear] = useState(new Date().getFullYear());
  const [newDirectorId, setNewDirectorId] = useState('');

  // New teacher assignment
  const [assignTeacherId, setAssignTeacherId] = useState('');
  const [assignSubjectId, setAssignSubjectId] = useState('');
  const [reassignTargetId, setReassignTargetId] = useState<string | null>(null);
  const [reassignTeacherId, setReassignTeacherId] = useState('');
  const [reassignDate, setReassignDate] = useState(new Date().toISOString().slice(0, 10));
  const [inheritOpenWindow, setInheritOpenWindow] = useState(false);

  // Enroll / change group
  const [enrollStudentId, setEnrollStudentId] = useState('');
  const [enrollStartDate, setEnrollStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [transferStudentId, setTransferStudentId] = useState<string | null>(null);
  const [transferNewGroupId, setTransferNewGroupId] = useState('');
  const [transferEffectiveDate, setTransferEffectiveDate] = useState(
    new Date().toISOString().slice(0, 10),
  );

  const loadGroupDetails = useCallback(async () => {
    if (!groupId) return;
    try {
      setIsLoading(true);
      setFeedback(null);
      const [grp, assignRes, enrollRes] = await Promise.all([
        academicService.getGroupById(groupId),
        academicService.getTeacherAssignmentsByGroup(groupId, { page: 1, limit: 100 }),
        academicService.getGroupEnrollments(groupId, { page: 1, limit: 100, date: enrollmentDate }),
      ]);
      setGroup(grp);
      setEditName(grp.name);
      setEditGrade(grp.grade);
      setEditYear(grp.schoolYear);
      setNewDirectorId(grp.directorId || '');
      setAssignments(assignRes.data || []);
      setEnrollments(enrollRes.data || []);
    } catch (err: unknown) {
      setFeedback({ type: 'err', text: getApiErrorMessage(err, 'No se pudo cargar el grupo.') });
    } finally {
      setIsLoading(false);
    }
  }, [groupId, enrollmentDate]);

  useEffect(() => {
    if (!groupId) return;
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) {
        void loadGroupDetails();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [groupId, loadGroupDetails]);

  const handleUpdateGroup = async (e: FormEvent) => {
    e.preventDefault();
    if (!groupId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      await academicService.updateGroup(groupId, {
        name: editName.trim(),
        grade: editGrade.trim(),
        schoolYear: Number(editYear),
      });
      setFeedback({ type: 'ok', text: 'Datos del grupo actualizados.' });
      await Promise.all([loadGroupDetails(), onUpdated()]);
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo actualizar el grupo.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangeDirector = async (e: FormEvent) => {
    e.preventDefault();
    if (!groupId || !newDirectorId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      const res = await academicService.updateGroupDirector(groupId, newDirectorId);
      setFeedback({ type: 'ok', text: res.message || 'Director de grupo actualizado.' });
      await Promise.all([loadGroupDetails(), onUpdated()]);
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo cambiar el director.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateAssignment = async (e: FormEvent) => {
    e.preventDefault();
    if (!group || !assignTeacherId || !assignSubjectId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      await academicService.createTeacherAssignment({
        teacherId: assignTeacherId,
        subjectId: assignSubjectId,
        groupId: group.id,
        schoolYear: group.schoolYear,
      });
      setAssignTeacherId('');
      setAssignSubjectId('');
      setFeedback({ type: 'ok', text: 'Asignación docente registrada correctamente.' });
      await loadGroupDetails();
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo crear la asignación.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReassignTeacher = async (e: FormEvent) => {
    e.preventDefault();
    if (!reassignTargetId || !reassignTeacherId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      const res = await academicService.reassignTeacher(reassignTargetId, {
        newTeacherId: reassignTeacherId,
        effectiveDate: reassignDate,
        inheritOpenWindowSessions: inheritOpenWindow,
      });
      setReassignTargetId(null);
      setFeedback({ type: 'ok', text: res.message });
      await loadGroupDetails();
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo reasignar la carga.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleEnrollStudent = async (e: FormEvent) => {
    e.preventDefault();
    if (!groupId || !enrollStudentId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      const res = await academicService.enrollStudent({
        studentId: enrollStudentId,
        groupId,
        startDate: enrollStartDate || undefined,
      });
      setEnrollStudentId('');
      setFeedback({
        type: res.warning ? 'warn' : 'ok',
        text: res.warning || 'Estudiante matriculado exitosamente en el grupo.',
      });
      await Promise.all([loadGroupDetails(), onUpdated()]);
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo matricular al estudiante.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTransferStudent = async (e: FormEvent) => {
    e.preventDefault();
    if (!transferStudentId || !transferNewGroupId) return;
    try {
      setIsSaving(true);
      setFeedback(null);
      const res = await academicService.changeStudentGroup({
        studentId: transferStudentId,
        newGroupId: transferNewGroupId,
        effectiveDate: transferEffectiveDate,
      });
      setTransferStudentId(null);
      setFeedback({ type: 'ok', text: res.message });
      await Promise.all([loadGroupDetails(), onUpdated()]);
    } catch (err: unknown) {
      setFeedback({
        type: 'err',
        text: getApiErrorMessage(err, 'No se pudo realizar el traslado.'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  return {
    tab,
    setTab,
    group,
    assignments,
    enrollments,
    enrollmentDate,
    setEnrollmentDate,
    isLoading,
    isSaving,
    feedback,
    setFeedback,
    editName,
    setEditName,
    editGrade,
    setEditGrade,
    editYear,
    setEditYear,
    newDirectorId,
    setNewDirectorId,
    assignTeacherId,
    setAssignTeacherId,
    assignSubjectId,
    setAssignSubjectId,
    reassignTargetId,
    setReassignTargetId,
    reassignTeacherId,
    setReassignTeacherId,
    reassignDate,
    setReassignDate,
    inheritOpenWindow,
    setInheritOpenWindow,
    enrollStudentId,
    setEnrollStudentId,
    enrollStartDate,
    setEnrollStartDate,
    transferStudentId,
    setTransferStudentId,
    transferNewGroupId,
    setTransferNewGroupId,
    transferEffectiveDate,
    setTransferEffectiveDate,
    handleUpdateGroup,
    handleChangeDirector,
    handleCreateAssignment,
    handleReassignTeacher,
    handleEnrollStudent,
    handleTransferStudent,
  };
}
