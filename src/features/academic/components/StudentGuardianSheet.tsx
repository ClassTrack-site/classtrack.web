import React from 'react';
import { BottomSheet, Button } from '@/shared/components/ui';
import { Loader2, FileSpreadsheet } from 'lucide-react';
import type { UserItem } from '@/features/users';
import type { GroupEnrollmentItem } from '../interfaces/academic.types';

interface StudentGuardianSheetProps {
  selectedStudent: GroupEnrollmentItem | null;
  studentProfile: UserItem | null;
  isLoadingStudentProfile: boolean;
  isDownloadingStudent: boolean;
  onDownloadBoletin: (student: GroupEnrollmentItem) => void;
  onClose: () => void;
}

export const StudentGuardianSheet: React.FC<StudentGuardianSheetProps> = ({
  selectedStudent,
  studentProfile,
  isLoadingStudentProfile,
  isDownloadingStudent,
  onDownloadBoletin,
  onClose,
}) => {
  return (
    <BottomSheet
      isOpen={!!selectedStudent}
      onClose={onClose}
      title={selectedStudent ? `${selectedStudent.firstName} ${selectedStudent.lastName}` : ''}
    >
      {selectedStudent && (
        <div className="space-y-3 pt-2 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 font-semibold block">Documento de Identidad:</span>
            <span className="font-bold text-slate-800">
              {selectedStudent.documentType} {selectedStudent.documentNumber}
            </span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 font-semibold block">Correo Institucional:</span>
            <span className="font-bold text-slate-800">{selectedStudent.email}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl space-y-1">
            <span className="text-slate-400 font-semibold block">Vigencia de Matrícula:</span>
            <span className="font-bold text-slate-800">
              Desde {String(selectedStudent.enrollmentStartDate).slice(0, 10)}
              {selectedStudent.enrollmentEndDate
                ? ` hasta ${String(selectedStudent.enrollmentEndDate).slice(0, 10)}`
                : ' (Activa)'}
            </span>
          </div>

          <div className="p-3 bg-sky-50/70 border border-sky-100 rounded-xl space-y-1">
            <span className="text-primary-text-on-soft font-bold block">
              Contacto del Acudiente (Solo Lectura):
            </span>
            {isLoadingStudentProfile ? (
              <div className="flex items-center gap-2 text-slate-400 py-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Consultando...
              </div>
            ) : (
              <div className="space-y-0.5 text-slate-800 font-medium">
                <p>Correo: {studentProfile?.guardianEmail || 'No registrado'}</p>
                <p>Teléfono: {studentProfile?.guardianPhone || 'No registrado'}</p>
              </div>
            )}
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full font-bold"
            leftIcon={<FileSpreadsheet className="h-4 w-4" />}
            isLoading={isDownloadingStudent}
            onClick={() => onDownloadBoletin(selectedStudent)}
          >
            Exportar Boletín Individual (.xlsx)
          </Button>

          <Button variant="outline" size="md" className="w-full font-bold" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      )}
    </BottomSheet>
  );
};
