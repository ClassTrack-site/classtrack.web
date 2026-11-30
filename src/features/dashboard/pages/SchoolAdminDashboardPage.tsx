import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Loader2 } from 'lucide-react';
import { Badge, Button, Card, PageHeader, StatCard } from '@/shared/components/ui';
import type { SessionItem } from '@/features/sessions';
import { useSchoolAdminDashboard } from '../hooks/useSchoolAdminDashboard';
import { SchoolCalendarPanel } from '../components/SchoolCalendarPanel';

function getSessionBadge(status: SessionItem['status']) {
  switch (status) {
    case 'completed':
      return <Badge variant="present">Completada</Badge>;
    case 'scheduled':
      return <Badge variant="sky">Programada</Badge>;
    case 'rescheduled':
      return <Badge variant="warning">Reprogramada</Badge>;
    case 'cancelled':
      return <Badge variant="absent">Cancelada</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
}

function formatDateBanner(dateIso: string): string {
  const parsed = new Date(`${dateIso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateIso;
  const formatted = parsed.toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export const SchoolAdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { stats, todaySessions, upcomingEvents, isLoading, error, loadDashboardData } =
    useSchoolAdminDashboard();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[360px] gap-3">
        <Loader2 className="h-7 w-7 text-primary animate-spin" />
        <p className="text-xs font-medium text-text-secondary">
          Cargando métricas institucionales...
        </p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <Card className="p-8 text-center space-y-3 max-w-md mx-auto">
        <p className="text-sm font-medium text-danger">{error || 'Error al obtener datos'}</p>
        <Button size="sm" variant="secondary" onClick={() => void loadDashboardData()}>
          Reintentar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="RESUMEN"
        title="Todo listo para un gran día."
        subtitle={formatDateBanner(stats.today.date)}
        action={
          <Button variant="primary" onClick={() => navigate('/sessions')}>
            Ver sesiones
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Estudiantes activos"
          value={stats.counts.totalStudents}
          caption={`Matriculados en ${stats.school.name}`}
        />
        <StatCard
          label="Equipo docente"
          value={stats.counts.totalTeachers}
          caption="Docentes de la institución"
        />
        <StatCard
          label="Grupos académicos"
          value={stats.counts.totalGroups}
          caption={`Distribuidos en ${stats.counts.totalClassrooms} aulas`}
        />
        <StatCard
          highlighted
          label="Asistencia semanal"
          value={`${stats.weeklyAttendanceRate.percentage.toFixed(1).replace('.', ',')} %`}
          caption={`${stats.today.completed}/${stats.today.totalSessions} sesiones completadas hoy`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <Card className="lg:col-span-8 p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
                La operación de hoy
              </h2>
              <p className="text-[12px] text-text-secondary mt-1">
                {stats.today.totalSessions}{' '}
                {stats.today.totalSessions === 1 ? 'sesión programada' : 'sesiones programadas'} para
                hoy
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/sessions')}
              className="text-[12px] font-medium text-primary hover:underline shrink-0 cursor-pointer"
            >
              Ver agenda →
            </button>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[540px]">
              <div className="bg-surface-subtle rounded-[8px] px-3 py-2.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
                <span className="col-span-3">HORA</span>
                <span className="col-span-4">CLASE</span>
                <span className="col-span-3">DOCENTE</span>
                <span className="col-span-2">ESTADO</span>
              </div>

              {todaySessions.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-text-secondary">
                  No hay sesiones programadas para hoy.
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {todaySessions.map((session) => (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => navigate(`/sessions/${session.id}/attendance`)}
                      className="w-full px-3 py-3.5 grid grid-cols-12 items-center gap-2 text-left hover:bg-primary-tint rounded-[8px] transition-colors cursor-pointer"
                    >
                      <span className="col-span-3 text-[12px] font-medium text-text-body tabular-nums">
                        {session.startTime.slice(0, 5)}–{session.endTime.slice(0, 5)}
                      </span>
                      <div className="col-span-4 min-w-0">
                        <p className="text-[13px] font-medium text-text-primary truncate">
                          {session.subjectName}
                        </p>
                        <p className="text-[11px] text-text-secondary truncate mt-0.5">
                          {session.groupName} · {session.classroomName}
                        </p>
                      </div>
                      <span className="col-span-3 text-[12px] text-text-body truncate">
                        {session.teacherFirstName} {session.teacherLastName}
                      </span>
                      <div className="col-span-2 flex items-center justify-between gap-2">
                        {getSessionBadge(session.status)}
                        <ChevronRight className="h-4 w-4 text-text-muted shrink-0" aria-hidden="true" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        <div className="lg:col-span-4">
          <SchoolCalendarPanel events={upcomingEvents} />
        </div>
      </div>
    </div>
  );
};
