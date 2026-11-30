import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button, Card, PageHeader } from '@/shared/components/ui';
import { useSessionsManagement } from '../hooks/useSessionsManagement';
import { SessionsFilterBar } from '../components/SessionsFilterBar';
import { SessionsTableCard } from '../components/SessionsTableCard';
import { GenerateSessionsSheet } from '../components/GenerateSessionsSheet';
import { SessionDetailSheet } from '../components/SessionDetailSheet';
import { SessionSidePanel } from '../components/SessionSidePanel';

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
    openSessionModal,
    handleGenerateSessions,
    handleReschedule,
    handleCancelSession,
    handleAssignSubstitute,
  } = useSessionsManagement();

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const activeSideSession =
    (selectedSession && sessions.find((s) => s.id === selectedSession.id) ? selectedSession : null) ||
    sessions[0] ||
    null;

  const handleRowSelect = async (sessionId: string) => {
    await openSessionModal(sessionId);
    if (window.innerWidth < 1024) setIsDetailModalOpen(true);
  };

  const handleOpenPanelAction = async (action: 'reschedule' | 'substitute' | 'cancel') => {
    if (!activeSideSession) return;
    await openSessionModal(activeSideSession.id);
    setActionTab(action);
    setIsDetailModalOpen(true);
  };

  const activeSideSubstitute = activeSideSession?.substituteTeacherId
    ? teachers.find((t) => t.id === activeSideSession.substituteTeacherId)
    : undefined;
  const activeSideSubstituteName = activeSideSubstitute
    ? `${activeSideSubstitute.firstName} ${activeSideSubstitute.lastName}`
    : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="SESIONES"
        title="Cada clase, bajo control."
        subtitle="Gestiona la agenda, las suplencias y los cambios de horario."
        action={
          isSchoolAdmin ? (
            <Button
              variant="primary"
              onClick={() => {
                setModalError(null);
                setIsGenerateOpen(true);
              }}
            >
              Generar sesiones
            </Button>
          ) : undefined
        }
      />

      {toastMsg && (
        <Card className="p-3.5 bg-success-soft border-success/20 text-success text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="font-medium">{toastMsg}</span>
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
        onClearFilters={() => {
          setGroupId('');
          setTeacherId('');
          setStatusFilter('');
          setPage(1);
        }}
      />

      {error && (
        <Card className="p-4 bg-danger-soft text-danger text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      {isLoading ? (
        <Card className="p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-7 w-7 text-primary animate-spin" />
          <p className="text-xs text-text-secondary">Consultando sesiones de clase...</p>
        </Card>
      ) : sessions.length === 0 ? (
        <Card className="p-12 text-center space-y-2">
          <Calendar className="h-8 w-8 text-text-muted mx-auto" />
          <p className="text-[14px] font-medium text-text-primary">
            No hay sesiones para los filtros seleccionados
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <SessionsTableCard
              title={startDate === endDate ? startDate : `${startDate} – ${endDate}`}
              sessions={sessions}
              meta={meta}
              selectedSessionId={activeSideSession?.id}
              onSelectSession={(id) => void handleRowSelect(id)}
              onPageChange={(p) => setPage(p)}
            />
          </div>
          <div className="hidden lg:block lg:col-span-4">
            <SessionSidePanel
              session={activeSideSession}
              substituteTeacherName={activeSideSubstituteName}
              isSchoolAdmin={isSchoolAdmin}
              onOpenAttendance={(id) => navigate(`/sessions/${id}/attendance`)}
              onOpenAction={(act) => void handleOpenPanelAction(act)}
            />
          </div>
        </div>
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
        selectedSession={isDetailModalOpen ? selectedSession : null}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedSession(null);
        }}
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
        onReschedule={async (e) => {
          await handleReschedule(e);
          setIsDetailModalOpen(false);
        }}
        substituteTeacherId={substituteTeacherId}
        onSubstituteTeacherIdChange={setSubstituteTeacherId}
        onAssignSubstitute={async (e) => {
          await handleAssignSubstitute(e);
          setIsDetailModalOpen(false);
        }}
        cancelReason={cancelReason}
        onCancelReasonChange={setCancelReason}
        onCancelSession={async (e) => {
          await handleCancelSession(e);
          setIsDetailModalOpen(false);
        }}
        modalError={modalError}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
