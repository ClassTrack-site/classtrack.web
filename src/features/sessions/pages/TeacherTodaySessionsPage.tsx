import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Badge,
  Button,
  InsetGroup,
  InsetItem,
  SegmentedControl,
} from '@/shared/components/ui';
import {
  Calendar,
  Clock,
  ChevronRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useTeacherTodaySessions } from '../hooks/useTeacherTodaySessions';

export const TeacherTodaySessionsPage: React.FC = () => {
  const navigate = useNavigate();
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

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-xs font-semibold text-slate-500">Cargando tus clases programadas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 text-center space-y-3 max-w-md mx-auto">
        <AlertCircle className="h-8 w-8 text-rose-500 mx-auto" />
        <p className="text-sm font-semibold text-rose-600">{error}</p>
        <Button size="sm" variant="secondary" onClick={() => void fetchSessions()}>
          Reintentar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-5 max-w-xl md:max-w-3xl mx-auto pb-12">
      <div className="flex items-center justify-between gap-3 px-1">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {rangeMode === 'today' ? 'Mis Clases de Hoy' : 'Ventana Activa (Últimas 72h)'}
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            {new Date().toLocaleDateString('es-CO', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/sessions')}>
          Ver Agenda
        </Button>
      </div>

      <SegmentedControl
        size="sm"
        options={[
          { value: 'today', label: 'Hoy' },
          { value: 'window72h', label: 'Ventana 72 Horas' },
        ]}
        value={rangeMode}
        onChange={(val) => setRangeMode(val as 'today' | 'window72h')}
      />

      {sessions.length === 0 ? (
        <Card className="p-8 text-center space-y-2">
          <Calendar className="h-10 w-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            {rangeMode === 'today'
              ? 'No tienes clases asignadas hoy'
              : 'No hay sesiones en los últimos 3 días'}
          </h3>
          <p className="text-xs text-slate-500">
            Puedes consultar tu horario semanal o la agenda completa de sesiones.
          </p>
          <div className="pt-2 flex justify-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate('/schedules')}>
              Mi Horario Semanal
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigate('/sessions')}>
              Agenda de Sesiones
            </Button>
          </div>
        </Card>
      ) : (
        <>
          {activeSession && (
            <Card glass className="border-sky-200/50 relative overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={activeSession.status === 'completed' ? 'present' : 'sky'} size="sm">
                      {activeSession.status === 'completed' ? 'Asistencia Tomada' : 'Programada'}
                    </Badge>
                    <Badge variant="neutral" size="sm">{activeSession.classroomName}</Badge>
                    {activeSession.substituteTeacherId === activeProfile?.userId && (
                      <Badge variant="warning" size="sm">Suplencia Puntual</Badge>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 mt-2">
                    {activeSession.subjectName} • {activeSession.groupName}
                  </h2>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>
                      {String(activeSession.date).slice(0, 10)} • {activeSession.startTime.slice(0, 5)} -{' '}
                      {activeSession.endTime.slice(0, 5)}
                    </span>
                  </div>
                  <div className="mt-3">
                    <Badge variant="warning" size="sm" dot>
                      Regla de 72h activa desde inicio de sesión
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full font-bold"
                  leftIcon={<CheckCircle2 className="h-4 w-4" />}
                  onClick={() => navigate(`/sessions/${activeSession.id}/attendance`)}
                >
                  Abrir Planilla de Asistencia
                </Button>
              </div>
            </Card>
          )}

          {remainingSessions.length > 0 && (
            <div className="pt-2">
              <h2 className="px-2 mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Otras Sesiones ({remainingSessions.length})
              </h2>

              <InsetGroup>
                {remainingSessions.map((s) => {
                  const isBlocked = s.status === 'cancelled' || s.status === 'rescheduled';
                  return (
                    <InsetItem
                      key={s.id}
                      clickable={!isBlocked}
                      onClick={!isBlocked ? () => navigate(`/sessions/${s.id}/attendance`) : undefined}
                      title={`${s.subjectName} • ${s.groupName}`}
                      subtitle={`${String(s.date).slice(0, 10)} • ${s.startTime.slice(0, 5)} - ${s.endTime.slice(0, 5)} • ${s.classroomName}${s.substituteTeacherId === activeProfile?.userId ? ' • Suplencia' : ''}`}
                      icon={<Calendar className="h-4 w-4" />}
                      iconBg="bg-emerald-100 text-emerald-700"
                      trailing={
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              s.status === 'completed'
                                ? 'present'
                                : s.status === 'cancelled'
                                  ? 'absent'
                                  : s.status === 'rescheduled'
                                    ? 'warning'
                                    : 'neutral'
                            }
                            size="sm"
                          >
                            {s.status === 'completed'
                              ? 'Completada'
                              : s.status === 'cancelled'
                                ? 'Cancelada'
                                : s.status === 'rescheduled'
                                  ? 'Reprogramada'
                                  : 'Programada'}
                          </Badge>
                          {!isBlocked && <ChevronRight className="h-4 w-4 text-slate-400" />}
                        </div>
                      }
                    />
                  );
                })}
              </InsetGroup>
            </div>
          )}
        </>
      )}
    </div>
  );
};
