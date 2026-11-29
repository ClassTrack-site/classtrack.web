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

interface DesktopNavItem {
  to: string;
  label: string;
  exact?: boolean;
  iconKey?: NavIconKey;
}

interface MobileTabConfig {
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
    return [{ to: '/admin/dashboard', label: 'Colegios SaaS' }];
  }

  if (role === 'school_admin') {
    return [
      { to: '/dashboard', label: 'Dashboard', exact: true },
      { to: '/users', label: 'Usuarios' },
      { to: '/academic', label: 'Académico' },
      { to: '/schedules', label: 'Horarios' },
      { to: '/sessions', label: 'Sesiones' },
      { to: '/imports', label: 'Cargas Excel' },
      { to: '/reports', label: 'Reportes' },
      { to: '/notifications', label: 'Notificaciones', iconKey: 'notifications' },
    ];
  }

  if (role === 'teacher') {
    return [
      { to: '/teacher/today', label: 'Mis Clases de Hoy', exact: true },
      { to: '/sessions', label: 'Agenda' },
      { to: '/schedules', label: 'Mi Horario' },
      ...(isGroupDirector
        ? [{ to: '/teacher/my-group', label: 'Mi Grupo Dirigido' }]
        : []),
      { to: '/reports', label: 'Reportes' },
    ];
  }

  if (role === 'student') {
    return [
      { to: '/student/schedule', label: 'Mi Horario' },
      { to: '/student/attendance', label: 'Mi Asistencia' },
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
      { id: '/teacher/today', label: 'Mis Clases', iconKey: 'teacher_today' },
      { id: '/sessions', label: 'Agenda', iconKey: 'sessions' },
      { id: '/schedules', label: 'Horarios', iconKey: 'schedules' },
      ...(isGroupDirector
        ? [{ id: '/teacher/my-group', label: 'Mi Grupo', iconKey: 'my_group' as const }]
        : []),
    ];
  }

  if (role === 'school_admin') {
    return [
      { id: '/dashboard', label: 'Inicio', iconKey: 'dashboard' },
      { id: '/users', label: 'Usuarios', iconKey: 'users' },
      { id: '/academic', label: 'Académico', iconKey: 'academic' },
      { id: '/sessions', label: 'Sesiones', iconKey: 'sessions' },
    ];
  }

  return [
    { id: '/student/schedule', label: 'Mi Horario', iconKey: 'student_schedule' },
    { id: '/student/attendance', label: 'Asistencia', iconKey: 'student_attendance' },
  ];
}
