import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card, InsetGroup, InsetItem } from '@/shared/components/ui';
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSessionsManagement } from '../hooks/useSessionsManagement';
import { SESSION_BADGE } from '../constants/sessionBadges';
import { SessionsFilterBar } from '../components/SessionsFilterBar';
import { GenerateSessionsSheet } from '../components/GenerateSessionsSheet';
import { SessionDetailSheet } from '../components/SessionDetailSheet';

export const SessionsManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    isSchoolAdmin,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    groupId,
    setGroupId,
    teacherId,
    setTeacherId,
    statusFilter,
    setStatusFilter,
    setPage,
    sessions,
    meta,
    groups,
    teachers,
    classrooms,
    isLoading,
    error,
    toastMsg,
    isGenerateOpen,
    setIsGenerateOpen,
    genStart,
    setGenStart,
    genEnd,
    setGenEnd,
    genGroupId,
    setGenGroupId,
    isSubmitting,
    modalError,
    setModalError,
    selectedSession,
    setSelectedSession,
    actionTab,
    setActionTab,
    resDate,
    setResDate,
    resStart,
    setResStart,
    resEnd,
    setResEnd,
    resClassroomId,
    setResClassroomId,
    resReason,
    setResReason,
    cancelReason,
    setCancelReason,
    substituteTeacherId,
    setSubstituteTeacherId,
    loadSessions,
    openSessionModal,
    handleGenerateSessions,
    handleReschedule,
    handleCancelSession,
    handleAssignSubstitute,
  } = useSessionsManagement();

  return (
    <div className="space-y-5 max-w-2xl md:max-w-5xl mx-auto pb-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Agenda y Gestión de Sesiones
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Proyección calendario, reprogramaciones, cancelaciones, suplencias y planillas
          </p>
        </div>
        {isSchoolAdmin && (
          <Button
            variant="primary"
            size="sm"
            leftIcon={<CalendarPlus className="h-4 w-4" />}
            onClick={() => {
              setModalError(null);
              setIsGenerateOpen(true);
            }}
          >
            Generar Sesiones
          </Button>
        )}
      </div>

      {toastMsg && (
        <Card className="p-3.5 bg-emerald-50 border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span className="font-semibold">{toastMsg}</span>
        </Card>
      )}

      <SessionsFilterBar
        isSchoolAdmin={isSchoolAdmin}
        startDate={startDate}
        onStartDateChange={(val) => {
          setStartDate(val);
          setPage(1);
        }}
        endDate={endDate}
        onEndDateChange={(val) => {
          setEndDate(val);
          setPage(1);
        }}
        groupId={groupId}
        onGroupIdChange={(val) => {
          setGroupId(val);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilterChange={(val) => {
          setStatusFilter(val);
          setPage(1);
        }}
        teacherId={teacherId}
        onTeacherIdChange={(val) => {
          setTeacherId(val);
          setPage(1);
        }}
        groups={groups}
        teachers={teachers}
        onRefresh={() => void loadSessions()}
      />

      {error && (
        <Card className="p-4 bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[240px] gap-2">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Consultando sesiones de clase...</p>
        </div>
      ) : sessions.length === 0 ? (
        <Card className="p-8 text-center space-y-2">
          <Calendar className="h-8 w-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">No hay sesiones para los filtros seleccionados</p>
          {isSchoolAdmin && (
            <p className="text-xs text-slate-400">
              Usa &quot;Generar Sesiones&quot; para proyectar las clases desde los horarios activos.
            </p>
          )}
        </Card>
      ) : (
        <>
          <InsetGroup title={`Sesiones Encontradas (${meta?.total ?? sessions.length})`}>
            {sessions.map((ses) => {
              const badge = SESSION_BADGE[ses.status];
              return (
                <InsetItem
                  key={ses.id}
                  clickable
                  onClick={() => void openSessionModal(ses.id)}
                  title={`${ses.subjectName} • ${ses.groupName}`}
                  subtitle={`${String(ses.date).slice(0, 10)} • ${ses.startTime.slice(0, 5)}-${ses.endTime.slice(0, 5)} • ${ses.classroomName} • Prof. ${ses.teacherFirstName} ${ses.teacherLastName}${ses.substituteTeacherId ? ' (Con Suplente)' : ''}`}
                  icon={<Calendar className="h-4 w-4" />}
                  trailing={
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <Badge variant={badge.variant} size="sm">{badge.label}</Badge>
                      {ses.status !== 'cancelled' && ses.status !== 'rescheduled' && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => navigate(`/sessions/${ses.id}/attendance`)}
                        >
                          Asistencia
                        </Button>
                      )}
                    </div>
                  }
                />
              );
            })}
          </InsetGroup>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-between px-2">
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasPrevPage}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                leftIcon={<ChevronLeft className="h-4 w-4" />}
              >
                Anterior
              </Button>
              <span className="text-xs font-semibold text-slate-500">
                Página {meta.page} de {meta.totalPages}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={!meta.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                rightIcon={<ChevronRight className="h-4 w-4" />}
              >
                Siguiente
              </Button>
            </div>
          )}
        </>
      )}

      <GenerateSessionsSheet
        isOpen={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
        genStart={genStart}
        onGenStartChange={setGenStart}
        genEnd={genEnd}
        onGenEndChange={setGenEnd}
        genGroupId={genGroupId}
        onGenGroupIdChange={setGenGroupId}
        groups={groups}
        onSubmit={handleGenerateSessions}
        isSubmitting={isSubmitting}
        modalError={modalError}
      />

      <SessionDetailSheet
        selectedSession={selectedSession}
        onClose={() => setSelectedSession(null)}
        isSchoolAdmin={isSchoolAdmin}
        actionTab={actionTab}
        onActionTabChange={setActionTab}
        onClearError={() => setModalError(null)}
        onOpenAttendance={(id) => navigate(`/sessions/${id}/attendance`)}
        classrooms={classrooms}
        teachers={teachers}
        resDate={resDate}
        onResDateChange={setResDate}
        resStart={resStart}
        onResStartChange={setResStart}
        resEnd={resEnd}
        onResEndChange={setResEnd}
        resClassroomId={resClassroomId}
        onResClassroomIdChange={setResClassroomId}
        resReason={resReason}
        onResReasonChange={setResReason}
        onReschedule={handleReschedule}
        substituteTeacherId={substituteTeacherId}
        onSubstituteTeacherIdChange={setSubstituteTeacherId}
        onAssignSubstitute={handleAssignSubstitute}
        cancelReason={cancelReason}
        onCancelReasonChange={setCancelReason}
        onCancelSession={handleCancelSession}
        modalError={modalError}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
