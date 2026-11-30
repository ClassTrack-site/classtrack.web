import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { Badge, Button, Card, PageHeader } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTeacherTodaySessions } from '../hooks/useTeacherTodaySessions';
import { TeacherSessionHeroCard } from '../components/TeacherSessionHeroCard';
import { TeacherSummaryPanel } from '../components/TeacherSummaryPanel';

function getSessionTotalHours(startTime: string, endTime: string): number {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(eh)) return 0;
  return Math.max(0, (eh * 60 + (em || 0) - (sh * 60 + (sm || 0))) / 60);
}

export const TeacherTodaySessionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    activeProfile,
    rangeMode,
    setRangeMode,
    sessions,
    activeSession,
    remainingSessions,
    isLoading,
    error,
    fetchSessions,
  } = useTeacherTodaySessions();

  const totalHours =
    Math.round(
      sessions.reduce((acc, s) => acc + getSessionTotalHours(s.startTime, s.endTime), 0) * 10,
    ) / 10;

  const todayFormatted = new Date().toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const dateCaption = todayFormatted.charAt(0).toUpperCase() + todayFormatted.slice(1);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3">
        <Loader2 className="h-7 w-7 text-primary animate-spin" />
        <p className="text-xs font-medium text-text-secondary">Cargando tus clases...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 text-center space-y-3 max-w-md mx-auto">
        <AlertCircle className="h-8 w-8 text-danger mx-auto" />
        <p className="text-sm font-medium text-danger">{error}</p>
        <Button size="sm" variant="secondary" onClick={() => void fetchSessions()}>
          Reintentar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MIS CLASES"
        title={`Buenos días, ${user?.firstName || 'Docente'}.`}
        subtitle={`${dateCaption} · Tu jornada, de un vistazo.`}
        action={
          <Button variant="primary" onClick={() => navigate('/sessions')}>
            Ver mi agenda
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-5">
          {sessions.length === 0 ? (
            <Card className="p-10 text-center space-y-3">
              <Calendar className="h-9 w-9 text-text-muted mx-auto" />
              <p className="text-[15px] font-semibold text-text-primary">
                {rangeMode === 'today'
                  ? 'No tienes clases asignadas hoy'
                  : 'No hay sesiones en las últimas 72 horas'}
              </p>
              <div className="flex justify-center gap-2 pt-2">
                <Button
                  size="sm"
                  variant={rangeMode === 'today' ? 'primary' : 'subtle'}
                  onClick={() => setRangeMode('today')}
                >
                  Hoy
                </Button>
                <Button
                  size="sm"
                  variant={rangeMode === 'window72h' ? 'primary' : 'subtle'}
                  onClick={() => setRangeMode('window72h')}
                >
                  Últimas 72 horas
                </Button>
              </div>
            </Card>
          ) : (
            <>
              {activeSession && (
                <TeacherSessionHeroCard
                  session={activeSession}
                  rangeMode={rangeMode}
                  isSubstitute={activeSession.substituteTeacherId === activeProfile?.userId}
                  onOpenAttendance={() => navigate(`/sessions/${activeSession.id}/attendance`)}
                />
              )}

              <Card className="p-5 sm:p-6 space-y-4">
                <div className="space-y-3">
                  <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
                    {activeSession ? 'El resto de tu jornada' : 'Tu jornada'}
                  </h2>

                  <div className="flex items-center gap-6 border-b border-border-subtle text-[12px]">
                    <button
                      type="button"
                      onClick={() => setRangeMode('today')}
                      className={`pb-2.5 -mb-px border-b-2 transition-colors cursor-pointer ${
                        rangeMode === 'today'
                          ? 'border-primary text-primary font-semibold'
                          : 'border-transparent text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Hoy
                    </button>
                    <button
                      type="button"
                      onClick={() => setRangeMode('window72h')}
                      className={`pb-2.5 -mb-px border-b-2 transition-colors cursor-pointer ${
                        rangeMode === 'window72h'
                          ? 'border-primary text-primary font-semibold'
                          : 'border-transparent text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Últimas 72 horas
                    </button>
                  </div>
                </div>

                {remainingSessions.length === 0 ? (
                  <p className="py-6 text-center text-[13px] text-text-secondary">
                    No tienes clases adicionales en esta vista.
                  </p>
                ) : (
                  <div className="divide-y divide-border-subtle">
                    {remainingSessions.map((ses) => {
                      const isBlocked = ses.status === 'cancelled' || ses.status === 'rescheduled';
                      const isSubstitute = ses.substituteTeacherId === activeProfile?.userId;
                      return (
                        <button
                          key={ses.id}
                          type="button"
                          disabled={isBlocked}
                          onClick={() => navigate(`/sessions/${ses.id}/attendance`)}
                          className="w-full py-4 flex items-center justify-between gap-3 text-left hover:bg-surface-subtle/70 px-2 rounded-[10px] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
                        >
                          <div className="flex items-center gap-5 sm:gap-8 min-w-0">
                            <span className="text-[12px] font-medium text-text-body tabular-nums shrink-0 w-[86px]">
                              {ses.startTime.slice(0, 5)}–{ses.endTime.slice(0, 5)}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[14px] font-medium text-text-primary truncate">
                                {ses.subjectName} · {ses.groupName}
                              </p>
                              <p className="text-[12px] text-text-secondary truncate mt-0.5">
                                {ses.classroomName} · {String(ses.date).slice(0, 10)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {isSubstitute ? (
                              <Badge variant="excused" size="sm">
                                Suplencia
                              </Badge>
                            ) : (
                              <Badge
                                variant={
                                  ses.status === 'completed'
                                    ? 'present'
                                    : ses.status === 'cancelled'
                                      ? 'absent'
                                      : ses.status === 'rescheduled'
                                        ? 'warning'
                                        : 'sky'
                                }
                                size="sm"
                              >
                                {ses.status === 'completed'
                                  ? 'Completada'
                                  : ses.status === 'cancelled'
                                    ? 'Cancelada'
                                    : ses.status === 'rescheduled'
                                      ? 'Reprogramada'
                                      : 'Programada'}
                              </Badge>
                            )}
                            {!isBlocked && (
                              <ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </Card>
            </>
          )}
        </div>

        <div className="lg:col-span-4">
          <TeacherSummaryPanel
            sessionCount={sessions.length}
            totalHours={totalHours}
            rangeMode={rangeMode}
            timezoneLabel="America/Bogota"
            onGoToSchedule={() => navigate('/schedules')}
          />
        </div>
      </div>
    </div>
  );
};
