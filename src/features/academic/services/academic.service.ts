import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse, PaginationParams } from '@/shared/types/api.types';
import type {
  AcademicGroup,
  AcademicPeriodItem,
  CalendarEventItem,
  ChangeStudentGroupPayload,
  ClassroomItem,
  CloseAcademicPeriodResponse,
  CloseAcademicYearPayload,
  CloseAcademicYearResponse,
  CreateAcademicPeriodPayload,
  CreateCalendarEventPayload,
  CreateClassroomPayload,
  CreateGroupPayload,
  CreateSubjectPayload,
  CreateTeacherAssignmentPayload,
  EnrollStudentPayload,
  EnrollStudentResponse,
  GroupEnrollmentItem,
  QueryEnrollmentsParams,
  ReassignTeacherPayload,
  ReassignTeacherResponse,
  ReopenAcademicPeriodResponse,
  SubjectItem,
  TeacherAssignmentItem,
  UpdateCalendarEventPayload,
  UpdateClassroomPayload,
  UpdateGroupPayload,
  UpdateSubjectPayload,
} from '../interfaces/academic.types';

export const academicService = {
  // 1. Aulas
  async getClassrooms(params?: PaginationParams): Promise<PaginatedResponse<ClassroomItem>> {
    const response = await apiClient.get<PaginatedResponse<ClassroomItem>>('/academic/classrooms', { params });
    return response.data;
  },

  async createClassroom(payload: CreateClassroomPayload): Promise<ClassroomItem> {
    const response = await apiClient.post<ClassroomItem>('/academic/classrooms', payload);
    return response.data;
  },

  async updateClassroom(id: string, payload: UpdateClassroomPayload): Promise<ClassroomItem> {
    const response = await apiClient.patch<ClassroomItem>(`/academic/classrooms/${id}`, payload);
    return response.data;
  },

  // 2. Materias
  async getSubjects(params?: PaginationParams): Promise<PaginatedResponse<SubjectItem>> {
    const response = await apiClient.get<PaginatedResponse<SubjectItem>>('/academic/subjects', { params });
    return response.data;
  },

  async createSubject(payload: CreateSubjectPayload): Promise<SubjectItem> {
    const response = await apiClient.post<SubjectItem>('/academic/subjects', payload);
    return response.data;
  },

  async updateSubject(id: string, payload: UpdateSubjectPayload): Promise<SubjectItem> {
    const response = await apiClient.patch<SubjectItem>(`/academic/subjects/${id}`, payload);
    return response.data;
  },

  // 3. Grupos y Directores
  async getGroups(params?: PaginationParams): Promise<PaginatedResponse<AcademicGroup>> {
    const response = await apiClient.get<PaginatedResponse<AcademicGroup>>('/academic/groups', { params });
    return response.data;
  },

  async getGroupById(id: string): Promise<AcademicGroup> {
    const response = await apiClient.get<AcademicGroup>(`/academic/groups/${id}`);
    return response.data;
  },

  async createGroup(payload: CreateGroupPayload): Promise<AcademicGroup> {
    const response = await apiClient.post<AcademicGroup>('/academic/groups', payload);
    return response.data;
  },

  async updateGroup(id: string, payload: UpdateGroupPayload): Promise<AcademicGroup> {
    const response = await apiClient.patch<AcademicGroup>(`/academic/groups/${id}`, payload);
    return response.data;
  },

  async updateGroupDirector(
    groupId: string,
    newDirectorId: string,
  ): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>(
      `/academic/groups/${groupId}/director`,
      { newDirectorId },
    );
    return response.data;
  },

  // 4. Asignaciones Docentes
  async getTeacherAssignmentsByGroup(
    groupId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResponse<TeacherAssignmentItem>> {
    const response = await apiClient.get<PaginatedResponse<TeacherAssignmentItem>>(
      `/academic/teacher-assignments/group/${groupId}`,
      { params },
    );
    return response.data;
  },

  async createTeacherAssignment(
    payload: CreateTeacherAssignmentPayload,
  ): Promise<TeacherAssignmentItem> {
    const response = await apiClient.post<TeacherAssignmentItem>(
      '/academic/teacher-assignments',
      payload,
    );
    return response.data;
  },

  async reassignTeacher(
    assignmentId: string,
    payload: ReassignTeacherPayload,
  ): Promise<ReassignTeacherResponse> {
    const response = await apiClient.post<ReassignTeacherResponse>(
      `/academic/teacher-assignments/${assignmentId}/reassign`,
      payload,
    );
    return response.data;
  },

  // 5. Matrículas y Ciclo Lectivo
  async getGroupEnrollments(
    groupId: string,
    params?: QueryEnrollmentsParams,
  ): Promise<PaginatedResponse<GroupEnrollmentItem>> {
    const response = await apiClient.get<PaginatedResponse<GroupEnrollmentItem>>(
      `/academic/enrollments/group/${groupId}`,
      { params },
    );
    return response.data;
  },

  async enrollStudent(payload: EnrollStudentPayload): Promise<EnrollStudentResponse> {
    const response = await apiClient.post<EnrollStudentResponse>('/academic/enrollments', payload);
    return response.data;
  },

  async changeStudentGroup(
    payload: ChangeStudentGroupPayload,
  ): Promise<{ message: string; previousEndDate: string; effectiveDate: string; newGroupId: string }> {
    const response = await apiClient.post('/academic/enrollments/change-group', payload);
    return response.data;
  },

  async closeAcademicYear(payload: CloseAcademicYearPayload): Promise<CloseAcademicYearResponse> {
    const response = await apiClient.post<CloseAcademicYearResponse>('/academic/year-close', payload);
    return response.data;
  },

  // 6. Calendario Escolar
  async getCalendar(params?: PaginationParams): Promise<PaginatedResponse<CalendarEventItem>> {
    const response = await apiClient.get<PaginatedResponse<CalendarEventItem>>('/academic/calendar', { params });
    return response.data;
  },

  async createCalendarEvent(payload: CreateCalendarEventPayload): Promise<CalendarEventItem> {
    const response = await apiClient.post<CalendarEventItem>('/academic/calendar', payload);
    return response.data;
  },

  async updateCalendarEvent(
    id: string,
    payload: UpdateCalendarEventPayload,
  ): Promise<CalendarEventItem> {
    const response = await apiClient.patch<CalendarEventItem>(`/academic/calendar/${id}`, payload);
    return response.data;
  },

  async deleteCalendarEvent(id: string): Promise<{ id: string; message: string }> {
    const response = await apiClient.delete<{ id: string; message: string }>(`/academic/calendar/${id}`);
    return response.data;
  },

  // 7. Periodos Académicos
  async getPeriods(params?: PaginationParams): Promise<PaginatedResponse<AcademicPeriodItem>> {
    const response = await apiClient.get<PaginatedResponse<AcademicPeriodItem>>('/academic/periods', { params });
    return response.data;
  },

  async createPeriod(payload: CreateAcademicPeriodPayload): Promise<AcademicPeriodItem> {
    const response = await apiClient.post<AcademicPeriodItem>('/academic/periods', payload);
    return response.data;
  },

  async closePeriod(periodId: string, force = false): Promise<CloseAcademicPeriodResponse> {
    const response = await apiClient.post<CloseAcademicPeriodResponse>(
      `/academic/periods/${periodId}/close`,
      { force },
    );
    return response.data;
  },

  async reopenPeriod(periodId: string, reason: string): Promise<ReopenAcademicPeriodResponse> {
    const response = await apiClient.post<ReopenAcademicPeriodResponse>(
      `/academic/periods/${periodId}/reopen`,
      { reason },
    );
    return response.data;
  },
};
