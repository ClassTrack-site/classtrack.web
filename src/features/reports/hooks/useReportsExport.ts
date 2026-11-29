import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/shared/hooks/useAuth';
import { academicService, type AcademicGroup, type SubjectItem } from '@/features/academic';
import { usersService, type UserItem } from '@/features/users';
import { getApiErrorMessage, triggerBlobDownload } from '@/shared/types/api.types';
import { reportsService } from '../services/reports.service';

export function useReportsExport() {
  const { activeProfile } = useAuth();
  const canExportIndividual =
    activeProfile?.role === 'school_admin' || Boolean(activeProfile?.isGroupDirector);

  const [reportMode, setReportMode] = useState<'group' | 'student'>('group');
  const [groups, setGroups] = useState<AcademicGroup[]>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [students, setStudents] = useState<UserItem[]>([]);

  const [selectedGroupId, setSelectedGroupId] = useState<string>('');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
  );
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const [isLoadingCatalogs, setIsLoadingCatalogs] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCatalogs = useCallback(async () => {
    try {
      setIsLoadingCatalogs(true);
      setError(null);
      const [groupsRes, subjectsRes, studentsRes] = await Promise.all([
        academicService.getGroups({ page: 1, limit: 100 }),
        academicService.getSubjects({ page: 1, limit: 100 }),
        canExportIndividual
          ? usersService.getUsers({ role: 'student', limit: 100 }).catch(() => null)
          : Promise.resolve(null),
      ]);
      const grpList = groupsRes.data || [];
      setGroups(grpList);
      setSubjects(subjectsRes.data || []);
      setStudents(studentsRes?.data || []);

      if (grpList.length > 0) {
        setSelectedGroupId(grpList[0].id);
      }
      if (studentsRes?.data && studentsRes.data.length > 0) {
        setSelectedStudentId(studentsRes.data[0].id);
      }
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar los catálogos institucionales.'));
    } finally {
      setIsLoadingCatalogs(false);
    }
  }, [canExportIndividual]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadCatalogs();
    });
    return () => {
      cancelled = true;
    };
  }, [loadCatalogs]);

  const downloadGroupReport = async () => {
    if (!selectedGroupId || !startDate || !endDate) {
      setError('Debes seleccionar un grupo académico y el rango de fechas.');
      return;
    }

    try {
      setIsDownloading(true);
      setError(null);
      const blob = await reportsService.downloadExcel({
        groupId: selectedGroupId,
        startDate,
        endDate,
        subjectId: selectedSubjectId || undefined,
      });
      const selGroup = groups.find((g) => g.id === selectedGroupId);
      const groupNameClean = selGroup ? selGroup.name.replace(/\s+/g, '_') : 'reporte';
      triggerBlobDownload(
        blob,
        `reporte_asistencia_${groupNameClean}_${startDate}_a_${endDate}.xlsx`,
      );
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Error al generar y descargar el reporte Excel.'));
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadStudentReport = async () => {
    if (!selectedStudentId || !startDate || !endDate) {
      setError('Debes seleccionar un estudiante y el rango de fechas.');
      return;
    }

    try {
      setIsDownloading(true);
      setError(null);
      const blob = await reportsService.downloadStudentExcel(selectedStudentId, {
        startDate,
        endDate,
        subjectId: selectedSubjectId || undefined,
      });
      const selStu = students.find((s) => s.id === selectedStudentId);
      const stuName = selStu
        ? `${selStu.firstName}_${selStu.lastName}`.replace(/\s+/g, '_')
        : selectedStudentId;
      triggerBlobDownload(blob, `boletin_${stuName}_${startDate}_a_${endDate}.xlsx`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible generar el boletín individual.'));
    } finally {
      setIsDownloading(false);
    }
  };

  return {
    canExportIndividual,
    reportMode,
    setReportMode,
    groups,
    subjects,
    students,
    selectedGroupId,
    setSelectedGroupId,
    selectedStudentId,
    setSelectedStudentId,
    selectedSubjectId,
    setSelectedSubjectId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    isLoadingCatalogs,
    isDownloading,
    error,
    setError,
    downloadGroupReport,
    downloadStudentReport,
  };
}
