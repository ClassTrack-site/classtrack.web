import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, Loader2, AlertTriangle } from 'lucide-react';
import { Button, Card } from '@/shared/components/ui';
import { useAttendanceSheet } from '../hooks/useAttendanceSheet';
import { AttendanceAuditTab } from '../components/AttendanceAuditTab';
import { AttendanceSummaryStrip } from '../components/AttendanceSummaryStrip';
import { AttendanceStudentList } from '../components/AttendanceStudentList';
import { StudentAttendanceModal } from '../components/StudentAttendanceModal';

export const AttendanceSheetPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();

  const {
    tab,
    setTab,
    session,
    data,
    students,
    selectedStudent,
    setSelectedStudent,
    remarksInput,
    setRemarksInput,
    auditReason,
    setAuditReason,
    auditLogs,
    auditMeta,
    setAuditPage,
    isLoading,
    isSaving,
    error,
    warningMsg,
    successMsg,
    isAdmin,
    canAssignExcused,
    counts,
    updateStudentStatus,
    markAllPresent,
    handleSave,
  } = useAttendanceSheet(sessionId);

  if (isLoading && !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] gap-3">
        <Loader2 className="h-7 w-7 text-primary animate-spin" />
        <p className="text-xs font-medium text-text-secondary">
          Cargando lista de estudiantes y sesión...
        </p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <Card className="p-8 text-center space-y-3 max-w-md mx-auto">
        <AlertTriangle className="h-8 w-8 text-danger mx-auto" />
        <p className="text-sm font-medium text-danger">{error}</p>
        <Button size="sm" variant="secondary" onClick={() => navigate(-1)}>
          Regresar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-primary hover:underline cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a mis clases</span>
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">MIS CLASES</p>
        <h1 className="text-[26px] sm:text-[32px] font-semibold tracking-tight text-text-primary leading-tight">
          {session ? `${session.subjectName} · ${session.groupName}` : 'Planilla de asistencia'}
        </h1>
        <p className="text-[13px] text-text-secondary">
          {session
            ? `${String(session.date).slice(0, 10)} · ${session.startTime.slice(0, 5)}–${session.endTime.slice(0, 5)} · ${session.classroomName} · ${session.teacherFirstName} ${session.teacherLastName}`
            : `Sesión: ${sessionId}`}
        </p>
      </div>

      {warningMsg && (
        <div className="p-3.5 bg-warning-soft text-warning rounded-[12px] text-xs flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{warningMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 bg-danger-soft text-danger rounded-[12px] text-xs flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <AttendanceSummaryStrip
        totalStudents={students.length}
        presents={counts.present}
        lates={counts.late}
        absents={counts.absent}
        excused={counts.excused}
        attendancePercentage={data ? data.summary.attendancePercentage : 0}
      />

      {tab === 'sheet' ? (
        <AttendanceStudentList
          students={students}
          canAssignExcused={canAssignExcused}
          canEditWindow={!warningMsg}
          unregisteredCount={counts.unregistered}
          auditReason={auditReason}
          onAuditReasonChange={setAuditReason}
          showAuditReasonInput={isAdmin || counts.excused > 0 || canAssignExcused}
          isSaving={isSaving}
          onSwitchToAudit={() => setTab('audit')}
          onMarkAllPresent={markAllPresent}
          onSelectStudent={(student) => {
            setSelectedStudent(student);
            setRemarksInput(student.remarks || '');
          }}
          onUpdateStatus={updateStudentStatus}
          onSave={() => void handleSave()}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[19px] font-semibold text-text-primary">Auditoría de cambios</h2>
            <Button size="sm" variant="subtle" onClick={() => setTab('sheet')}>
              ← Volver a la planilla
            </Button>
          </div>
          <AttendanceAuditTab
            auditLogs={auditLogs}
            auditMeta={auditMeta}
            onPageChange={setAuditPage}
          />
        </div>
      )}

      <StudentAttendanceModal
        selectedStudent={selectedStudent}
        canAssignExcused={canAssignExcused}
        remarksInput={remarksInput}
        onRemarksChange={setRemarksInput}
        onUpdateStatus={updateStudentStatus}
        onClose={() => setSelectedStudent(null)}
      />

      {successMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-success text-on-primary px-5 py-3 rounded-[14px] shadow-card-preview flex items-center gap-2 text-sm font-medium"
        >
          <CheckCircle2 className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
};
