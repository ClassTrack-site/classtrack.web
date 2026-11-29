import { useState, useEffect, useCallback } from 'react';
import { reportsService } from '@/features/reports';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { usersService, type UserItem } from '@/features/users';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage, triggerBlobDownload } from '@/shared/types/api.types';
import { academicService } from '../services/academic.service';
import type { AcademicGroup, GroupEnrollmentItem } from '../interfaces/academic.types';

export function useMyGroupDirector() {
  const { activeProfile } = useAuth();

  const [group, setGroup] = useState<AcademicGroup | null>(null);
  const [students, setStudents] = useState<GroupEnrollmentItem[]>([]);
  const [groupSessions, setGroupSessions] = useState<SessionItem[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<GroupEnrollmentItem | null>(null);
  const [studentProfile, setStudentProfile] = useState<UserItem | null>(null);
  const [isLoadingStudentProfile, setIsLoadingStudentProfile] = useState(false);

  const [activeTab, setActiveTab] = useState<'students' | 'sessions'>('students');
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloadingStudent, setIsDownloadingStudent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGroupData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const groupsRes = await academicService.getGroups({ page: 1, limit: 100 });
      const groupsList = groupsRes.data || [];

      const directedGroup =
        groupsList.find((g) => g.directorId === activeProfile?.userId) ?? groupsList[0] ?? null;

      if (directedGroup) {
        setGroup(directedGroup);
        const todayIso = new Date().toISOString().slice(0, 10);
        const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);

        const [enrollmentsRes, sessionsRes] = await Promise.all([
          academicService.getGroupEnrollments(directedGroup.id, { page: 1, limit: 100 }),
          sessionsService
            .getSessions({
              groupId: directedGroup.id,
              startDate: weekAgo,
              endDate: todayIso,
              limit: 30,
            })
            .catch(() => null),
        ]);
        setStudents(enrollmentsRes.data || []);
        setGroupSessions(sessionsRes?.data || []);
      } else {
        setGroup(null);
      }
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar la información de tu grupo.'));
    } finally {
      setIsLoading(false);
    }
  }, [activeProfile?.userId]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void fetchGroupData();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchGroupData]);

  const handleOpenStudentDetail = async (st: GroupEnrollmentItem) => {
    setSelectedStudent(st);
    setStudentProfile(null);
    try {
      setIsLoadingStudentProfile(true);
      const profile = await usersService.getUserById(st.id);
      setStudentProfile(profile);
    } catch {
      setStudentProfile(null);
    } finally {
      setIsLoadingStudentProfile(false);
    }
  };

  const downloadGroupReport = async () => {
    if (!group) return;
    try {
      setIsDownloading(true);
      const today = new Date().toISOString().split('T')[0];
      const startOfYear = `${new Date().getFullYear()}-01-01`;

      const blob = await reportsService.downloadExcel({
        groupId: group.id,
        startDate: startOfYear,
        endDate: today,
      });
      triggerBlobDownload(blob, `reporte_${group.name.replace(/\s+/g, '_')}.xlsx`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Error descargando reporte analítico.'));
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadStudentBoletin = async (st: GroupEnrollmentItem) => {
    try {
      setIsDownloadingStudent(true);
      const today = new Date().toISOString().split('T')[0];
      const startOfYear = `${new Date().getFullYear()}-01-01`;
      const blob = await reportsService.downloadStudentExcel(st.id, {
        startDate: startOfYear,
        endDate: today,
      });
      triggerBlobDownload(
        blob,
        `boletin_${st.firstName}_${st.lastName}_${startOfYear}_${today}.xlsx`.replace(/\s+/g, '_'),
      );
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo exportar el boletín individual.'));
    } finally {
      setIsDownloadingStudent(false);
    }
  };

  return {
    group,
    students,
    groupSessions,
    selectedStudent,
    setSelectedStudent,
    studentProfile,
    isLoadingStudentProfile,
    activeTab,
    setActiveTab,
    isLoading,
    isDownloading,
    isDownloadingStudent,
    error,
    fetchGroupData,
    handleOpenStudentDetail,
    downloadGroupReport,
    downloadStudentBoletin,
  };
}
