import React from 'react';
import {
  Badge,
  Button,
  Card,
  InsetGroup,
  InsetItem,
  SegmentedControl,
} from '@/shared/components/ui';
import { Calendar, Clock, Loader2, RefreshCw, School, AlertCircle } from 'lucide-react';
import { useStudentSchedule } from '../hooks/useStudentSchedule';

const DAY_OPTIONS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
  { value: 6, label: 'Sáb' },
] as const;

export const StudentSchedulePage: React.FC = () => {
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

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Cargando tu horario escolar...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-14">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Mi Horario</h1>
            {primaryGroupName && <Badge variant="sky">{primaryGroupName}</Badge>}
          </div>
          <p className="text-xs text-slate-500 font-medium">
            {referenceDate
              ? `Fecha de referencia: ${referenceDate}`
              : 'Horario semanal vigente de tu matrícula'}
          </p>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => void loadData()}
          leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
        >
          Actualizar
        </Button>
      </div>

      {error && (
        <Card className="p-4 bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {!groupId ? (
        <Card className="p-8 text-center space-y-2">
          <School className="h-9 w-9 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">Sin matrícula activa</h3>
          <p className="text-xs text-slate-500">
            Actualmente no tienes una matrícula vigente asociada a un grupo académico.
          </p>
        </Card>
      ) : (
        <>
          <SegmentedControl
            options={[...DAY_OPTIONS]}
            value={selectedDay}
            onChange={(val) => setSelectedDay(Number(val))}
          />

          {daySchedules.length === 0 ? (
            <Card className="p-8 text-center space-y-1.5">
              <Calendar className="h-8 w-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">No tienes clases este día</p>
              <p className="text-xs text-slate-400">Selecciona otro día en la barra superior.</p>
            </Card>
          ) : (
            <InsetGroup title="Franjas Horarias Asignadas">
              {daySchedules.map((item) => (
                <InsetItem
                  key={item.id}
                  title={`${item.subjectName} (${item.subjectCode})`}
                  subtitle={`${item.startTime.slice(0, 5)} - ${item.endTime.slice(0, 5)} • ${item.classroomName} • Prof. ${item.teacherFirstName} ${item.teacherLastName}`}
                  icon={<Clock className="h-4 w-4" />}
                  trailing={<Badge variant="sky" size="sm">{item.classroomName}</Badge>}
                />
              ))}
            </InsetGroup>
          )}
        </>
      )}

      {todaySessions.length > 0 && (
        <InsetGroup title="Sesiones Programadas de Hoy">
          {todaySessions.map((ses) => (
            <InsetItem
              key={ses.id}
              title={`${ses.subjectName} • ${ses.startTime.slice(0, 5)} - ${ses.endTime.slice(0, 5)}`}
              subtitle={`${ses.classroomName} • Prof. ${ses.teacherFirstName} ${ses.teacherLastName}${ses.cancellationReason ? ` • Motivo: ${ses.cancellationReason}` : ''}`}
              icon={<Calendar className="h-4 w-4" />}
              trailing={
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
                    ? 'Dictada'
                    : ses.status === 'cancelled'
                      ? 'Cancelada'
                      : ses.status === 'rescheduled'
                        ? 'Reprogramada'
                        : 'Programada'}
                </Badge>
              }
            />
          ))}
        </InsetGroup>
      )}

      {calendarEvents.length > 0 && (
        <InsetGroup title="Próximos Eventos del Calendario Institucional">
          {calendarEvents.slice(0, 5).map((ev) => (
            <InsetItem
              key={ev.id}
              title={ev.name}
              subtitle={`${String(ev.startDate).slice(0, 10)} al ${String(ev.endDate).slice(0, 10)}`}
              icon={<Calendar className="h-4 w-4" />}
              trailing={
                <Badge variant={ev.isNonTeachingDay ? 'warning' : 'neutral'} size="sm">
                  {ev.isNonTeachingDay ? 'No lectivo' : ev.type}
                </Badge>
              }
            />
          ))}
        </InsetGroup>
      )}
    </div>
  );
};
