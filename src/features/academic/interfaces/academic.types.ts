export interface AcademicGroup {
  id: string;
  name: string;
  grade: string;
  schoolYear: number;
  directorId?: string | null;
  directorFirstName?: string | null;
  directorLastName?: string | null;
  directorEmail?: string | null;
  studentCount: number;
}

export interface CreateGroupPayload {
  name: string;
  grade: string;
  schoolYear: number;
  directorId: string;
}

export interface UpdateGroupPayload {
  name?: string;
  grade?: string;
  schoolYear?: number;
}

export interface SubjectItem {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  isActive: boolean;
}

export interface CreateSubjectPayload {
  name: string;
  code: string;
  description?: string;
}

export interface UpdateSubjectPayload {
  name?: string;
  code?: string;
  description?: string;
}

export interface ClassroomItem {
  id: string;
  name: string;
  code: string;
  capacity: number;
  isActive: boolean;
}

export interface CreateClassroomPayload {
  name: string;
  code: string;
  capacity: number;
}

export interface UpdateClassroomPayload {
  name?: string;
  code?: string;
  capacity?: number;
}

export type CalendarEventType = 'period' | 'holiday' | 'vacation' | 'pedagogical_day';

export interface CalendarEventItem {
  id: string;
  name: string;
  type: CalendarEventType | string;
  startDate: string;
  endDate: string;
  isNonTeachingDay: boolean;
  isActive: boolean;
  cancelledSessionsCount?: number;
}

export interface CreateCalendarEventPayload {
  name: string;
  type: CalendarEventType;
  startDate: string;
  endDate: string;
  isNonTeachingDay?: boolean;
}

export interface UpdateCalendarEventPayload {
  name?: string;
  type?: CalendarEventType;
  startDate?: string;
  endDate?: string;
  isNonTeachingDay?: boolean;
}

export interface TeacherAssignmentItem {
  id: string;
  schoolYear: number;
  teacherId: string;
  teacherFirstName: string;
  teacherLastName: string;
  subjectId: string;
  subjectName: string;
  subjectCode: string;
}

export interface CreateTeacherAssignmentPayload {
  teacherId: string;
  subjectId: string;
  groupId: string;
  schoolYear: number;
}

export interface ReassignTeacherPayload {
  newTeacherId: string;
  effectiveDate: string;
  inheritOpenWindowSessions?: boolean;
}

export interface ReassignTeacherResponse {
  assignmentId: string;
  newTeacherId: string;
  effectiveDate: string;
  reassignedSessions: number;
  inheritedOpenWindowSessions: number;
  message: string;
}

export interface GroupEnrollmentItem {
  id: string;
  documentNumber: string;
  documentType: string;
  firstName: string;
  lastName: string;
  email: string;
  enrollmentStartDate: string;
  enrollmentEndDate?: string | null;
}

export interface QueryEnrollmentsParams {
  page?: number;
  limit?: number;
  date?: string;
}

export interface EnrollStudentPayload {
  studentId: string;
  groupId: string;
  startDate?: string;
}

export interface EnrollStudentResponse {
  id: string;
  studentId: string;
  groupId: string;
  startDate: string;
  status: string;
  warning?: string;
}

export interface ChangeStudentGroupPayload {
  studentId: string;
  newGroupId: string;
  effectiveDate: string;
}

export interface CloseAcademicYearPayload {
  closingDate: string;
  nextStartDate?: string;
  promotions?: Array<{ fromGroupId: string; toGroupId: string }>;
  graduatedGroupIds?: string[];
}

export interface CloseAcademicYearResponse {
  closingDate: string;
  closedEnrollments: number;
  graduatedEnrollments: number;
  promotedEnrollments: number;
  message: string;
}

export interface AcademicPeriodItem {
  id: string;
  name: string;
  schoolYear: number;
  startDate: string;
  endDate: string;
  status: 'open' | 'closed';
  isActive: boolean;
  closedAt?: string | null;
  reopenedAt?: string | null;
  reopenReason?: string | null;
}

export interface CreateAcademicPeriodPayload {
  name: string;
  schoolYear: number;
  startDate: string;
  endDate: string;
}

export interface CloseAcademicPeriodResponse {
  id: string;
  name: string;
  status: 'closed';
  forced: boolean;
  unregisteredCount: number;
  open72hCount: number;
  message: string;
}

export interface ReopenAcademicPeriodResponse {
  id: string;
  name: string;
  status: 'open';
  reopenedAt: string;
  reopenReason: string;
  message: string;
}
