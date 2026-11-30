import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { RoleGuard } from './RoleGuard';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { PageLoader } from '@/shared/components/PageLoader';

// Página Pública de Presentación (Landing Page)
const LandingPage = lazy(() =>
  import('@/features/landing/pages/LandingPage').then((m) => ({
    default: m.LandingPage,
  })),
);

// Páginas de Autenticación
const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({
    default: m.LoginPage,
  })),
);
const ActivateAccountPage = lazy(() =>
  import('@/features/auth/pages/ActivateAccountPage').then((m) => ({
    default: m.ActivateAccountPage,
  })),
);
const ForgotPasswordPage = lazy(() =>
  import('@/features/auth/pages/ForgotPasswordPage').then((m) => ({
    default: m.ForgotPasswordPage,
  })),
);

// Páginas Operativas
const TeacherTodaySessionsPage = lazy(() =>
  import('@/features/sessions/pages/TeacherTodaySessionsPage').then((m) => ({
    default: m.TeacherTodaySessionsPage,
  })),
);
const AttendanceSheetPage = lazy(() =>
  import('@/features/attendance/pages/AttendanceSheetPage').then((m) => ({
    default: m.AttendanceSheetPage,
  })),
);
const MyGroupDirectorPage = lazy(() =>
  import('@/features/academic/pages/MyGroupDirectorPage').then((m) => ({
    default: m.MyGroupDirectorPage,
  })),
);
const SchoolAdminDashboardPage = lazy(() =>
  import('@/features/dashboard/pages/SchoolAdminDashboardPage').then((m) => ({
    default: m.SchoolAdminDashboardPage,
  })),
);
const UsersDirectoryPage = lazy(() =>
  import('@/features/users/pages/UsersDirectoryPage').then((m) => ({
    default: m.UsersDirectoryPage,
  })),
);
const AcademicStructurePage = lazy(() =>
  import('@/features/academic/pages/AcademicStructurePage').then((m) => ({
    default: m.AcademicStructurePage,
  })),
);
const SchedulesMatrixPage = lazy(() =>
  import('@/features/schedules/pages/SchedulesMatrixPage').then((m) => ({
    default: m.SchedulesMatrixPage,
  })),
);
const BulkImportsPage = lazy(() =>
  import('@/features/imports/pages/BulkImportsPage').then((m) => ({
    default: m.BulkImportsPage,
  })),
);
const ReportsPage = lazy(() =>
  import('@/features/reports/pages/ReportsPage').then((m) => ({
    default: m.ReportsPage,
  })),
);
const SuperAdminDashboardPage = lazy(() =>
  import('@/features/schools/pages/SuperAdminDashboardPage').then((m) => ({
    default: m.SuperAdminDashboardPage,
  })),
);
const StudentSchedulePage = lazy(() =>
  import('@/features/me/pages/StudentSchedulePage').then((m) => ({
    default: m.StudentSchedulePage,
  })),
);
const StudentAttendancePage = lazy(() =>
  import('@/features/me/pages/StudentAttendancePage').then((m) => ({
    default: m.StudentAttendancePage,
  })),
);
const SessionsManagementPage = lazy(() =>
  import('@/features/sessions/pages/SessionsManagementPage').then((m) => ({
    default: m.SessionsManagementPage,
  })),
);
const NotificationsQueuePage = lazy(() =>
  import('@/features/notifications/pages/NotificationsQueuePage').then((m) => ({
    default: m.NotificationsQueuePage,
  })),
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<PageLoader fullScreen message="Cargando módulo..." />}>
          <Routes>
            {/* Rutas Públicas de Presentación y Acceso */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/activate" element={<ActivateAccountPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Rutas Protegidas en DashboardLayout */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              {/* Portal Docente */}
              <Route
                path="/teacher/today"
                element={
                  <RoleGuard allowedRoles={['teacher']}>
                    <TeacherTodaySessionsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/teacher/my-group"
                element={
                  <RoleGuard allowedRoles={['teacher']}>
                    <MyGroupDirectorPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/sessions/:sessionId/attendance"
                element={
                  <RoleGuard allowedRoles={['teacher', 'school_admin']}>
                    <AttendanceSheetPage />
                  </RoleGuard>
                }
              />

              {/* Panel Administrador de Colegio */}
              <Route
                path="/dashboard"
                element={
                  <RoleGuard allowedRoles={['school_admin']}>
                    <SchoolAdminDashboardPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/users"
                element={
                  <RoleGuard allowedRoles={['school_admin']}>
                    <UsersDirectoryPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/academic"
                element={
                  <RoleGuard allowedRoles={['school_admin']}>
                    <AcademicStructurePage />
                  </RoleGuard>
                }
              />
              <Route
                path="/schedules"
                element={
                  <RoleGuard allowedRoles={['school_admin', 'teacher']}>
                    <SchedulesMatrixPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/imports"
                element={
                  <RoleGuard allowedRoles={['school_admin']}>
                    <BulkImportsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/reports"
                element={
                  <RoleGuard allowedRoles={['school_admin', 'teacher']}>
                    <ReportsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/sessions"
                element={
                  <RoleGuard allowedRoles={['school_admin', 'teacher']}>
                    <SessionsManagementPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/notifications"
                element={
                  <RoleGuard allowedRoles={['school_admin']}>
                    <NotificationsQueuePage />
                  </RoleGuard>
                }
              />

              {/* Portal Estudiante */}
              <Route
                path="/student/schedule"
                element={
                  <RoleGuard allowedRoles={['student']}>
                    <StudentSchedulePage />
                  </RoleGuard>
                }
              />
              <Route
                path="/student/attendance"
                element={
                  <RoleGuard allowedRoles={['student']}>
                    <StudentAttendancePage />
                  </RoleGuard>
                }
              />

              {/* Panel Super Administrador SaaS */}
              <Route
                path="/admin/dashboard"
                element={
                  <RoleGuard allowedRoles={['general_admin']}>
                    <SuperAdminDashboardPage />
                  </RoleGuard>
                }
              />
            </Route>

            {/* Fallback 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};
