import React from 'react';
import { Button, Input, InsetGroup, InsetItem, Select } from '@/shared/components/ui';
import { UserPlus, ArrowRightLeft } from 'lucide-react';
import type { UserItem } from '@/features/users';
import type { AcademicGroup, GroupEnrollmentItem } from '../interfaces/academic.types';

interface GroupStudentsTabProps {
  groupId: string | null;
  allGroups: AcademicGroup[];
  students: UserItem[];
  enrollments: GroupEnrollmentItem[];
  enrollStudentId: string;
  onEnrollStudentIdChange: (v: string) => void;
  enrollStartDate: string;
  onEnrollStartDateChange: (v: string) => void;
  onEnrollStudent: (e: React.FormEvent) => void;
  enrollmentDate: string;
  onEnrollmentDateChange: (v: string) => void;
  transferStudentId: string | null;
  onToggleTransfer: (studentId: string | null) => void;
  transferNewGroupId: string;
  onTransferNewGroupIdChange: (v: string) => void;
  transferEffectiveDate: string;
  onTransferEffectiveDateChange: (v: string) => void;
  onTransferStudent: (e: React.FormEvent) => void;
  isSaving: boolean;
}

export const GroupStudentsTab: React.FC<GroupStudentsTabProps> = ({
  groupId,
  allGroups,
  students,
  enrollments,
  enrollStudentId,
  onEnrollStudentIdChange,
  enrollStartDate,
  onEnrollStartDateChange,
  onEnrollStudent,
  enrollmentDate,
  onEnrollmentDateChange,
  transferStudentId,
  onToggleTransfer,
  transferNewGroupId,
  onTransferNewGroupIdChange,
  transferEffectiveDate,
  onTransferEffectiveDateChange,
  onTransferStudent,
  isSaving,
}) => {
  return (
    <div className="space-y-4">
      <form onSubmit={onEnrollStudent} className="space-y-2.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
        <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
          <UserPlus className="h-3.5 w-3.5 text-primary" /> Matricular Estudiante en este Grupo
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Select
            label="Estudiante *"
            required
            value={enrollStudentId}
            onChange={(e) => onEnrollStudentIdChange(e.target.value)}
            options={[
              { value: '', label: 'Seleccionar estudiante...' },
              ...students.map((st) => ({
                value: st.id,
                label: `${st.firstName} ${st.lastName} (${st.documentNumber})`,
              })),
            ]}
          />
          <Input
            label="Fecha de Inicio"
            type="date"
            value={enrollStartDate}
            onChange={(e) => onEnrollStartDateChange(e.target.value)}
          />
        </div>
        <Button type="submit" size="sm" variant="primary" isLoading={isSaving}>
          Matricular Estudiante
        </Button>
      </form>

      <div className="flex items-end gap-2">
        <Input
          label="Consultar matrículas vigentes a la fecha:"
          type="date"
          value={enrollmentDate}
          onChange={(e) => onEnrollmentDateChange(e.target.value)}
        />
      </div>

      <InsetGroup title={`Estudiantes Matriculados (${enrollments.length})`}>
        {enrollments.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500">
            No hay estudiantes para la fecha consultada.
          </div>
        ) : (
          enrollments.map((st) => (
            <div key={st.id} className="p-3 space-y-2">
              <InsetItem
                className="px-0 py-0"
                title={`${st.firstName} ${st.lastName}`}
                subtitle={`${st.documentType} ${st.documentNumber} • Ingreso: ${String(st.enrollmentStartDate).slice(0, 10)}`}
                trailing={
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<ArrowRightLeft className="h-3.5 w-3.5" />}
                    onClick={() => {
                      onToggleTransfer(transferStudentId === st.id ? null : st.id);
                      onTransferNewGroupIdChange('');
                    }}
                  >
                    Trasladar
                  </Button>
                }
              />
              {transferStudentId === st.id && (
                <form onSubmit={onTransferStudent} className="p-3 bg-amber-50/70 rounded-xl space-y-2 border border-amber-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Select
                      label="Grupo Destino *"
                      required
                      value={transferNewGroupId}
                      onChange={(e) => onTransferNewGroupIdChange(e.target.value)}
                      options={[
                        { value: '', label: 'Seleccionar destino...' },
                        ...allGroups
                          .filter((g) => g.id !== groupId)
                          .map((g) => ({ value: g.id, label: g.name })),
                      ]}
                    />
                    <Input
                      label="Fecha Efectiva Traslado *"
                      type="date"
                      required
                      value={transferEffectiveDate}
                      onChange={(e) => onTransferEffectiveDateChange(e.target.value)}
                    />
                  </div>
                  <Button type="submit" size="sm" variant="primary" isLoading={isSaving}>
                    Ejecutar Cambio de Grupo
                  </Button>
                </form>
              )}
            </div>
          ))
        )}
      </InsetGroup>
    </div>
  );
};
