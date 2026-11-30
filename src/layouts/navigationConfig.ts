import type { Role } from '@/shared/types/auth.types';

export type NavIconKey =
  | 'dashboard'
  | 'users'
  | 'academic'
  | 'schedules'
  | 'sessions'
  | 'imports'
  | 'reports'
  | 'notifications'
  | 'teacher_today'
  | 'my_group'
  | 'student_schedule'
  | 'student_attendance'
  | 'schools';

export interface DesktopNavItem {
  to: string;
  label: string;
  exact?: boolean;
  iconKey: NavIconKey;
}

export interface MobileTabConfig {
  id: string;
  label: string;
  iconKey: NavIconKey;
}

export function getDesktopNavItems(
  role: Role | undefined,
  isGlobalAdmin: boolean | undefined,
  isGroupDirector: boolean | undefined,
): DesktopNavItem[] {
  if (isGlobalAdmin) {
    return [{ to: '/admin/dashboard', label: 'Colegios', iconKey: 'schools' }];
  }

  if (role === 'school_admin') {
    return [
      { to: '/dashboard', label: 'Resumen', exact: true, iconKey: 'dashboard' },
      { to: '/users', label: 'Usuarios', iconKey: 'users' },
      { to: '/academic', label: 'Académico', iconKey: 'academic' },
      { to: '/schedules', label: 'Horarios', iconKey: 'schedules' },
      { to: '/sessions', label: 'Sesiones', iconKey: 'sessions' },
      { to: '/imports', label: 'Importaciones', iconKey: 'imports' },
      { to: '/reports', label: 'Reportes', iconKey: 'reports' },
      { to: '/notifications', label: 'Notificaciones', iconKey: 'notifications' },
    ];
  }

  if (role === 'teacher') {
    return [
      { to: '/teacher/today', label: 'Mis clases', exact: true, iconKey: 'teacher_today' },
      { to: '/schedules', label: 'Mi horario', iconKey: 'schedules' },
      { to: '/sessions', label: 'Agenda', iconKey: 'sessions' },
      ...(isGroupDirector
        ? [{ to: '/teacher/my-group', label: 'Mi grupo', iconKey: 'my_group' as const }]
        : []),
      { to: '/reports', label: 'Reportes', iconKey: 'reports' },
    ];
  }

  if (role === 'student') {
    return [
      { to: '/student/schedule', label: 'Mi horario', iconKey: 'student_schedule' },
      { to: '/student/attendance', label: 'Mi asistencia', iconKey: 'student_attendance' },
    ];
  }

  return [];
}

export function getMobileTabConfigs(
  role: Role | undefined,
  isGlobalAdmin: boolean | undefined,
  isGroupDirector: boolean | undefined,
): MobileTabConfig[] {
  if (isGlobalAdmin) {
    return [{ id: '/admin/dashboard', label: 'Colegios', iconKey: 'schools' }];
  }

  if (role === 'teacher') {
    return [
      { id: '/teacher/today', label: 'Mis clases', iconKey: 'teacher_today' },
      { id: '/schedules', label: 'Horario', iconKey: 'schedules' },
      ...(isGroupDirector
        ? [{ id: '/teacher/my-group', label: 'Mi grupo', iconKey: 'my_group' as const }]
        : [{ id: '/sessions', label: 'Agenda', iconKey: 'sessions' as const }]),
    ];
  }

  if (role === 'school_admin') {
    return [
      { id: '/dashboard', label: 'Resumen', iconKey: 'dashboard' },
      { id: '/users', label: 'Usuarios', iconKey: 'users' },
      { id: '/academic', label: 'Académico', iconKey: 'academic' },
      { id: '/sessions', label: 'Sesiones', iconKey: 'sessions' },
    ];
  }

  return [
    { id: '/student/schedule', label: 'Mi horario', iconKey: 'student_schedule' },
    { id: '/student/attendance', label: 'Asistencia', iconKey: 'student_attendance' },
  ];
}

export function resolveBreadcrumbLabel(
  pathname: string,
  navItems: DesktopNavItem[],
): string {
  if (pathname.includes('/attendance') && pathname.startsWith('/sessions/')) {
    return 'Planilla de asistencia';
  }
  const match = navItems.find((item) =>
    item.exact ? pathname === item.to : pathname.startsWith(item.to),
  );
  return match?.label || 'Inicio';
}
