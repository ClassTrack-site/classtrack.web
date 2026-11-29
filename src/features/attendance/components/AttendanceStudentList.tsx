import React from 'react';
import { Button, InsetGroup } from '@/shared/components/ui';
import { Loader2, Save } from 'lucide-react';
import type { StudentAttendanceItem } from '../interfaces/attendance.types';

interface AttendanceStudentListProps {
  students: StudentAttendanceItem[];
  canAssignExcused: boolean;
  unregisteredCount: number;
  isSaving: boolean;
  onSelectStudent: (student: StudentAttendanceItem) => void;
  onUpdateStatus: (
    studentId: string,
    status: 'present' | 'late' | 'absent' | 'excused',
  ) => void;
  onSave: () => void;
}

export const AttendanceStudentList: React.FC<AttendanceStudentListProps> = ({
  students,
  canAssignExcused,
  unregisteredCount,
  isSaving,
  onSelectStudent,
  onUpdateStatus,
  onSave,
}) => {
  return (
    <>
      <div>
        <div className="flex items-center justify-between px-2 mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Estudiantes Matriculados ({students.length})
          </h2>
          <span className="text-[11px] text-slate-400">Toca el estado o la fila para observar</span>
        </div>

        <InsetGroup>
          {students.map((student) => (
            <div
              key={student.studentId}
              className="flex items-center justify-between p-3.5 hover:bg-slate-50/80 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectStudent(student)}
                className="min-w-0 pr-2 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
              >
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {student.firstName} {student.lastName}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {student.documentType} {student.documentNumber}
                  {student.remarks ? ` • "${student.remarks}"` : ''}
                </p>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={`Marcar presente a ${student.firstName} ${student.lastName}`}
                  onClick={() => onUpdateStatus(student.studentId, 'present')}
                  className={`h-8 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    student.status === 'present'
                      ? 'bg-success text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  P
                </button>
                <button
                  type="button"
                  aria-label={`Marcar tardanza a ${student.firstName} ${student.lastName}`}
                  onClick={() => onUpdateStatus(student.studentId, 'late')}
                  className={`h-8 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    student.status === 'late'
                      ? 'bg-warning text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  T
                </button>
                <button
                  type="button"
                  aria-label={`Marcar ausente a ${student.firstName} ${student.lastName}`}
                  onClick={() => onUpdateStatus(student.studentId, 'absent')}
                  className={`h-8 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    student.status === 'absent'
                      ? 'bg-danger-vivid text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  A
                </button>
                {canAssignExcused && (
                  <button
                    type="button"
                    aria-label={`Marcar excusado a ${student.firstName} ${student.lastName}`}
                    onClick={() => onUpdateStatus(student.studentId, 'excused')}
                    className={`h-8 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      student.status === 'excused'
                        ? 'bg-primary text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    E
                  </button>
                )}
              </div>
            </div>
          ))}
        </InsetGroup>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200/60 z-30 flex items-center justify-center">
        <div className="max-w-xl md:max-w-3xl w-full flex items-center justify-between gap-4">
          <div className="text-xs text-slate-500 hidden sm:block">
            {unregisteredCount > 0
              ? `${unregisteredCount} sin registrar se guardarán como presentes.`
              : 'Todos los estados están asignados.'}
          </div>
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto font-bold px-8 shadow-md"
            leftIcon={
              isSaving ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Save className="h-5 w-5" />
              )
            }
            disabled={isSaving}
            onClick={onSave}
          >
            {isSaving ? 'Guardando...' : 'Guardar Asistencia'}
          </Button>
        </div>
      </div>
    </>
  );
};
