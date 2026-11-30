import React from 'react';
import { MessageSquarePlus } from 'lucide-react';
import { Badge, Button, Card } from '@/shared/components/ui';
import type { StudentAttendanceItem } from '../interfaces/attendance.types';
import { AttendanceSaveCard } from './AttendanceSaveCard';

interface AttendanceStudentListProps {
  students: StudentAttendanceItem[];
  canAssignExcused: boolean;
  canEditWindow: boolean;
  unregisteredCount: number;
  auditReason: string;
  onAuditReasonChange: (value: string) => void;
  showAuditReasonInput: boolean;
  isSaving: boolean;
  onSwitchToAudit: () => void;
  onMarkAllPresent: () => void;
  onSelectStudent: (student: StudentAttendanceItem) => void;
  onUpdateStatus: (
    studentId: string,
    status: 'present' | 'late' | 'absent' | 'excused',
  ) => void;
  onSave: () => void;
}

const CODE_OPTIONS: ReadonlyArray<{
  code: 'P' | 'T' | 'A' | 'E';
  status: 'present' | 'late' | 'absent' | 'excused';
  label: string;
  activeClass: string;
}> = [
  { code: 'P', status: 'present', label: 'Presente', activeClass: 'bg-success-soft border-success text-success font-semibold' },
  { code: 'T', status: 'late', label: 'Tarde', activeClass: 'bg-warning-soft border-warning text-warning font-semibold' },
  { code: 'A', status: 'absent', label: 'Ausente', activeClass: 'bg-danger-soft border-danger text-danger font-semibold' },
  { code: 'E', status: 'excused', label: 'Excusa', activeClass: 'bg-purple-soft border-purple text-purple font-semibold' },
];

export const AttendanceStudentList: React.FC<AttendanceStudentListProps> = ({
  students,
  canAssignExcused,
  canEditWindow,
  unregisteredCount,
  auditReason,
  onAuditReasonChange,
  showAuditReasonInput,
  isSaving,
  onSwitchToAudit,
  onMarkAllPresent,
  onSelectStudent,
  onUpdateStatus,
  onSave,
}) => {
  const visibleButtons = canAssignExcused ? CODE_OPTIONS : CODE_OPTIONS.slice(0, 3);

  return (
    <div className="space-y-5">
      <Card className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-4">
              <h2 className="text-[19px] sm:text-[21px] font-semibold text-text-primary tracking-tight">
                Registro de asistencia
              </h2>
              <button
                type="button"
                onClick={onSwitchToAudit}
                className="text-[12px] font-medium text-text-secondary hover:text-primary cursor-pointer"
              >
                Auditoría
              </button>
            </div>
            <p className="text-[11px] text-text-secondary mt-1">
              P Presente · T Tarde · A Ausente · E Excusa
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <Button type="button" variant="subtle" size="sm" onClick={onMarkAllPresent}>
              Todos presentes
            </Button>
            <Badge variant={canEditWindow ? 'present' : 'warning'} size="sm">
              {canEditWindow ? 'Registro disponible' : 'Ventana cerrada (>72h)'}
            </Badge>
          </div>
        </div>

        <div className="hidden sm:grid bg-surface-subtle rounded-[8px] px-3.5 py-2 grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
          <span className="col-span-5">ESTUDIANTE</span>
          <span className="col-span-4">ESTADO</span>
          <span className="col-span-3">OBSERVACIONES</span>
        </div>

        <div className="divide-y divide-border-subtle">
          {students.map((student) => (
            <div
              key={student.studentId}
              className="py-3 sm:px-2 grid grid-cols-1 sm:grid-cols-12 items-center gap-2.5"
            >
              <div className="sm:col-span-5 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-text-primary truncate">
                    {student.firstName} {student.lastName}
                  </p>
                  <p className="text-[11px] text-text-secondary mt-0.5 tabular-nums truncate">
                    {student.documentType} {student.documentNumber}
                    {student.remarks ? <span className="sm:hidden"> · {student.remarks}</span> : null}
                  </p>
                </div>

                <div className="flex items-center gap-1 sm:hidden shrink-0">
                  {visibleButtons.map((opt) => {
                    const active = student.status === opt.status;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        aria-label={`Marcar ${opt.label} a ${student.firstName} ${student.lastName}`}
                        onClick={() => onUpdateStatus(student.studentId, opt.status)}
                        className={`h-[31px] w-[28px] rounded-[7px] text-[11px] border transition-colors cursor-pointer ${
                          active
                            ? opt.activeClass
                            : 'bg-surface-subtle border-transparent text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        {opt.code}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-label={`Observaciones de ${student.firstName} ${student.lastName}`}
                    onClick={() => onSelectStudent(student)}
                    className="h-[31px] w-[28px] rounded-[7px] text-text-secondary hover:bg-surface-subtle flex items-center justify-center cursor-pointer"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="hidden sm:flex sm:col-span-4 items-center gap-2">
                {visibleButtons.map((opt) => {
                  const active = student.status === opt.status;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-label={`Marcar ${opt.label} a ${student.firstName} ${student.lastName}`}
                      onClick={() => onUpdateStatus(student.studentId, opt.status)}
                      className={`h-[31px] w-[42px] rounded-[8px] text-[12px] border transition-colors cursor-pointer ${
                        active
                          ? opt.activeClass
                          : 'bg-surface-subtle border-transparent text-text-secondary hover:text-text-primary font-medium'
                      }`}
                    >
                      {opt.code}
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:block sm:col-span-3 min-w-0">
                <button
                  type="button"
                  onClick={() => onSelectStudent(student)}
                  className={`text-[12px] truncate max-w-full text-left hover:underline cursor-pointer ${
                    student.remarks ? 'text-text-body' : 'text-text-secondary/80'
                  }`}
                >
                  {student.remarks || 'Añadir observación'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-text-secondary pt-2 border-t border-border-subtle">
          Mostrando {students.length} {students.length === 1 ? 'estudiante' : 'estudiantes'}
        </p>
      </Card>

      <AttendanceSaveCard
        unregisteredCount={unregisteredCount}
        showAuditReasonInput={showAuditReasonInput}
        auditReason={auditReason}
        onAuditReasonChange={onAuditReasonChange}
        isSaving={isSaving}
        onSave={onSave}
      />
    </div>
  );
};
