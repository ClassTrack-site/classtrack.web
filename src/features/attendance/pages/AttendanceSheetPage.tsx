import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Badge, Button, Input, SegmentedControl } from '@/shared/components/ui';
import { CheckCircle2, ChevronLeft, Clock, Loader2, AlertTriangle, CheckCheck } from 'lucide-react';
import { useAttendanceSheet } from '../hooks/useAttendanceSheet';
import { AttendanceAuditTab } from '../components/AttendanceAuditTab';
import { StudentAttendanceModal } from '../components/StudentAttendanceModal';
import { AttendanceStudentList } from '../components/AttendanceStudentList';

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
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-xs font-semibold text-slate-500">Cargando lista de estudiantes y sesión...</p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <Card className="p-6 text-center space-y-3 max-w-md mx-auto">
        <AlertTriangle className="h-8 w-8 text-rose-500 mx-auto" />
        <p className="text-sm font-semibold text-rose-600">{error}</p>
        <Button size="sm" variant="secondary" onClick={() => navigate(-1)}>
          Regresar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-5 max-w-xl md:max-w-3xl mx-auto pb-24">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            leftIcon={<ChevronLeft className="h-5 w-5" />}
          >
            Volver
          </Button>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight truncate">
              {session ? `${session.subjectName} • ${session.groupName}` : 'Planilla de Asistencia'}
            </h1>
            <p className="text-xs text-slate-500 truncate">
              {session
                ? `${String(session.date).slice(0, 10)} • ${session.startTime.slice(0, 5)} a ${session.endTime.slice(0, 5)} • ${session.classroomName}`
                : `Sesión: ${sessionId}`}
            </p>
          </div>
        </div>

        {tab === 'sheet' && (
          <Button
            variant="secondary"
            size="sm"
            onClick={markAllPresent}
            leftIcon={<CheckCheck className="h-4 w-4 text-emerald-600" />}
          >
            Todos Presentes
          </Button>
        )}
      </div>

      <SegmentedControl
        size="sm"
        options={[
          { value: 'sheet', label: `Planilla (${students.length})` },
          { value: 'audit', label: `Auditoría (${auditMeta?.total ?? auditLogs.length})` },
        ]}
        value={tab}
        onChange={(val) => setTab(val as 'sheet' | 'audit')}
      />

      {warningMsg && (
        <div className="p-3.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl text-xs flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
          <span>{warningMsg}</span>
        </div>
      )}

      {tab === 'sheet' ? (
        <>
          <Card glass className="border-sky-200/50 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm font-bold text-slate-800">
                  Control de Regla de 72 Horas y Periodos
                </span>
              </div>
              <Badge variant="warning" size="md" dot>
                Porcentaje: {data ? `${data.summary.attendancePercentage.toFixed(1)}%` : '0%'}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              {canAssignExcused
                ? 'Tienes permiso para registrar excusas (requiere justificación >= 5 caracteres). Las sesiones en periodos cerrados están bloqueadas.'
                : 'Los docentes registran Presente, Tardanza o Ausente dentro de 72h. Únicamente el Director de este grupo o el Administrador puede aprobar excusas (RN-ASI-03).'}
            </p>

            {(isAdmin || counts.excused > 0 || canAssignExcused) && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <Input
                  label="Motivo general de modificación / excusa (Auditoría RN-ASI-03 / >72h):"
                  placeholder="Ej: Corrección autorizada o excusa médica presentada por acudiente"
                  value={auditReason}
                  onChange={(e) => setAuditReason(e.target.value)}
                  className="text-xs"
                />
              </div>
            )}
          </Card>

          <div className="grid grid-cols-4 gap-2.5 text-center">
            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
              <p className="text-xl font-black text-success">{counts.present}</p>
              <p className="text-xs font-bold text-emerald-700">Presentes</p>
            </div>
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-2xl">
              <p className="text-xl font-black text-warning">{counts.late}</p>
              <p className="text-xs font-bold text-amber-700">Tardes</p>
            </div>
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl">
              <p className="text-xl font-black text-danger-vivid">{counts.absent}</p>
              <p className="text-xs font-bold text-rose-700">Ausentes</p>
            </div>
            <div className="p-3 bg-sky-50 border border-sky-100 rounded-2xl">
              <p className="text-xl font-black text-primary">{counts.excused}</p>
              <p className="text-xs font-bold text-sky-700">Excusas</p>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <AttendanceStudentList
            students={students}
            canAssignExcused={canAssignExcused}
            unregisteredCount={counts.unregistered}
            isSaving={isSaving}
            onSelectStudent={(student) => {
              setSelectedStudent(student);
              setRemarksInput(student.remarks || '');
            }}
            onUpdateStatus={updateStudentStatus}
            onSave={() => void handleSave()}
          />
        </>
      ) : (
        <AttendanceAuditTab
          auditLogs={auditLogs}
          auditMeta={auditMeta}
          onPageChange={setAuditPage}
        />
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
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-success text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-sm font-bold animate-in fade-in slide-in-from-top-4"
        >
          <CheckCircle2 className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
};
