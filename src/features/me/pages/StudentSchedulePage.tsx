import React from 'react';
import { Calendar, Loader2, RefreshCw, School, AlertCircle } from 'lucide-react';
import { Button, Card, PageHeader } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import { useStudentSchedule } from '../hooks/useStudentSchedule';
import { StudentUpcomingEventsCard } from '../components/StudentUpcomingEventsCard';

const DAY_OPTIONS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
  { value: 6, label: 'Sáb' },
] as const;

export const StudentSchedulePage: React.FC = () => {
  const { user } = useAuth();
  const {
    selectedDay,
    setSelectedDay,
    groupId,
    referenceDate,
    daySchedules,
    primaryGroupName,
    todaySessions,
    calendarEvents,
    isLoading,
    error,
    loadData,
  } = useStudentSchedule();

  const firstClass = todaySessions[0] || daySchedules[0];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="h-7 w-7 text-primary animate-spin" />
        <p className="text-xs text-text-secondary font-medium">Cargando tu horario escolar...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MI HORARIO"
        title="Tu semana empieza aquí."
        subtitle={`Hola, ${user?.firstName || 'estudiante'}. ${
          primaryGroupName ? `Este es tu horario de ${primaryGroupName}.` : 'Horario semanal vigente.'
        }`}
        action={
          <Button
            size="sm"
            variant="subtle"
            onClick={() => void loadData()}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Actualizar
          </Button>
        }
      />

      {error && (
        <Card className="p-4 bg-danger-soft text-danger text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {!groupId ? (
        <Card className="p-10 text-center space-y-2">
          <School className="h-9 w-9 text-text-muted mx-auto" />
          <h2 className="text-[15px] font-semibold text-text-primary">Sin matrícula activa</h2>
          <p className="text-xs text-text-secondary">
            Actualmente no tienes una matrícula vigente asociada a un grupo académico.
          </p>
        </Card>
      ) : (
        <>
          {/* Primera clase destacada (Figma 17) */}
          {firstClass && (
            <Card
              tone="soft-blue"
              className="hidden sm:flex p-6 items-center justify-between gap-6"
            >
              <div className="space-y-2 min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-hover">
                  TU PRIMERA CLASE DE HOY
                </p>
                <h2 className="text-[28px] font-semibold text-accent-ink tracking-tight leading-tight">
                  {firstClass.subjectName}
                </h2>
                <p className="text-[13px] text-accent-ink-muted">
                  {firstClass.teacherFirstName} {firstClass.teacherLastName} · {firstClass.classroomName}
                </p>
              </div>

              <div className="text-right shrink-0 space-y-2.5">
                <p className="text-[28px] font-medium text-accent-ink tabular-nums">
                  {firstClass.startTime.slice(0, 5)}–{firstClass.endTime.slice(0, 5)}
                </p>
                {referenceDate && (
                  <span className="inline-block px-2.5 py-1 rounded-[8px] bg-surface text-primary-hover text-[11px] font-medium">
                    {referenceDate}
                  </span>
                )}
              </div>
            </Card>
          )}

          {/* Split horario semanal + calendario institucional */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <Card className="lg:col-span-8 p-5 sm:p-6 space-y-5">
              <div className="space-y-3">
                <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
                  Tu horario semanal
                </h2>

                {/* Píldoras en móvil (Figma 21) y pestañas subrayadas en escritorio (Figma 17) */}
                <div className="grid grid-cols-6 gap-1.5 sm:hidden">
                  {DAY_OPTIONS.map((d) => {
                    const active = selectedDay === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setSelectedDay(d.value)}
                        className={`h-[44px] rounded-[12px] text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary font-semibold'
                            : 'bg-surface border border-border-subtle text-text-secondary'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:flex items-center gap-8 border-b border-border-subtle text-[13px]">
                  {DAY_OPTIONS.map((d) => {
                    const active = selectedDay === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setSelectedDay(d.value)}
                        className={`pb-2.5 -mb-px border-b-2 transition-colors cursor-pointer ${
                          active
                            ? 'border-primary text-primary font-semibold'
                            : 'border-transparent text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {daySchedules.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <Calendar className="h-8 w-8 text-text-muted mx-auto" />
                  <p className="text-[14px] font-medium text-text-primary">
                    No tienes clases este día
                  </p>
                  <p className="text-xs text-text-secondary">
                    Selecciona otro día de la semana.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {daySchedules.map((item) => {
                    const palette = getSubjectColorStyle(item.subjectName);
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5"
                      >
                        <span className="hidden sm:block text-[13px] font-medium text-text-body tabular-nums w-[96px] shrink-0">
                          {item.startTime.slice(0, 5)}–{item.endTime.slice(0, 5)}
                        </span>

                        <div
                          className={`relative flex-1 rounded-[12px] p-4 pl-5 flex items-center justify-between gap-3 ${palette.bg}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-[2px] ${palette.bar}`}
                          />
                          <div className="min-w-0">
                            <p className="sm:hidden text-[11px] font-medium text-text-secondary tabular-nums">
                              {item.startTime.slice(0, 5)}–{item.endTime.slice(0, 5)}
                            </p>
                            <p className={`text-[15px] font-semibold truncate ${palette.title}`}>
                              {item.subjectName}
                            </p>
                            <p className="text-[12px] text-text-body truncate mt-0.5">
                              {item.teacherFirstName} {item.teacherLastName}
                              <span className="sm:hidden"> · {item.classroomName}</span>
                            </p>
                          </div>
                          <span className="hidden sm:block text-[12px] text-text-body shrink-0">
                            {item.classroomName}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            <div className="lg:col-span-4">
              <StudentUpcomingEventsCard events={calendarEvents} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
