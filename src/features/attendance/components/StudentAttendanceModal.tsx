import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import type { StudentAttendanceItem } from '../interfaces/attendance.types';

interface StudentAttendanceModalProps {
  selectedStudent: StudentAttendanceItem | null;
  canAssignExcused: boolean;
  remarksInput: string;
  onRemarksChange: (value: string) => void;
  onUpdateStatus: (
    studentId: string,
    status: 'present' | 'late' | 'absent' | 'excused',
    remarks?: string,
  ) => void;
  onClose: () => void;
}

export const StudentAttendanceModal: React.FC<StudentAttendanceModalProps> = ({
  selectedStudent,
  canAssignExcused,
  remarksInput,
  onRemarksChange,
  onUpdateStatus,
  onClose,
}) => {
  return (
    <BottomSheet
      isOpen={!!selectedStudent}
      onClose={onClose}
      title={selectedStudent ? `${selectedStudent.firstName} ${selectedStudent.lastName}` : ''}
    >
      {selectedStudent && (
        <div className="space-y-4 pt-2">
          <div>
            <p className="text-xs text-slate-400 font-medium">Documento de Identidad:</p>
            <p className="text-sm font-semibold text-slate-800">
              {selectedStudent.documentType} {selectedStudent.documentNumber}
            </p>
          </div>

          <div>
            <span className="text-xs text-slate-500 font-bold block mb-2">Seleccionar Estado:</span>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={selectedStudent.status === 'present' ? 'primary' : 'secondary'}
                size="md"
                className={selectedStudent.status === 'present' ? 'bg-success border-success' : ''}
                onClick={() => onUpdateStatus(selectedStudent.studentId, 'present')}
              >
                Presente (P)
              </Button>
              <Button
                variant={selectedStudent.status === 'late' ? 'primary' : 'secondary'}
                size="md"
                className={selectedStudent.status === 'late' ? 'bg-warning border-warning' : ''}
                onClick={() => onUpdateStatus(selectedStudent.studentId, 'late')}
              >
                Tardanza (T)
              </Button>
              <Button
                variant={selectedStudent.status === 'absent' ? 'primary' : 'secondary'}
                size="md"
                className={selectedStudent.status === 'absent' ? 'bg-danger-vivid border-danger-vivid' : ''}
                onClick={() => onUpdateStatus(selectedStudent.studentId, 'absent')}
              >
                Inasistencia (A)
              </Button>
              {canAssignExcused && (
                <Button
                  variant={selectedStudent.status === 'excused' ? 'primary' : 'secondary'}
                  size="md"
                  className={selectedStudent.status === 'excused' ? 'bg-primary border-primary' : ''}
                  onClick={() => onUpdateStatus(selectedStudent.studentId, 'excused')}
                >
                  Excusado (E)
                </Button>
              )}
            </div>
          </div>

          <Input
            label="Observaciones / Justificación (mín. 5 chars para Excusado):"
            placeholder="Ej. Incapacidad médica / Llegó 10 min tarde..."
            value={remarksInput}
            onChange={(e) => onRemarksChange(e.target.value)}
          />

          <Button
            variant="primary"
            size="lg"
            className="w-full font-bold mt-2"
            onClick={() => {
              const targetStatus =
                selectedStudent.status === 'unregistered' ? 'present' : selectedStudent.status;
              onUpdateStatus(selectedStudent.studentId, targetStatus, remarksInput);
              onClose();
            }}
          >
            Confirmar Cambios
          </Button>
        </div>
      )}
    </BottomSheet>
  );
};
