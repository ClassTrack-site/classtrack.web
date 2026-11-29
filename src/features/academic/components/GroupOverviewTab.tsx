import React from 'react';
import { Button, Input, Select } from '@/shared/components/ui';
import { Edit3, ShieldCheck } from 'lucide-react';
import type { UserItem } from '@/features/users';

interface GroupOverviewTabProps {
  editName: string;
  onEditNameChange: (v: string) => void;
  editGrade: string;
  onEditGradeChange: (v: string) => void;
  editYear: number;
  onEditYearChange: (v: number) => void;
  onUpdateGroup: (e: React.FormEvent) => void;
  newDirectorId: string;
  onNewDirectorIdChange: (v: string) => void;
  teachers: UserItem[];
  onChangeDirector: (e: React.FormEvent) => void;
  isSaving: boolean;
}

export const GroupOverviewTab: React.FC<GroupOverviewTabProps> = ({
  editName,
  onEditNameChange,
  editGrade,
  onEditGradeChange,
  editYear,
  onEditYearChange,
  onUpdateGroup,
  newDirectorId,
  onNewDirectorIdChange,
  teachers,
  onChangeDirector,
  isSaving,
}) => {
  return (
    <div className="space-y-4">
      <form onSubmit={onUpdateGroup} className="space-y-2.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <Edit3 className="h-3.5 w-3.5 text-primary" />
          <span>Editar Información del Grupo</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Input
            label="Nombre *"
            required
            value={editName}
            onChange={(e) => onEditNameChange(e.target.value)}
          />
          <Input
            label="Grado *"
            required
            value={editGrade}
            onChange={(e) => onEditGradeChange(e.target.value)}
          />
          <Input
            label="Año Lectivo *"
            type="number"
            required
            value={String(editYear)}
            onChange={(e) => onEditYearChange(Number(e.target.value))}
          />
        </div>
        <Button type="submit" size="sm" variant="secondary" isLoading={isSaving}>
          Guardar Cambios
        </Button>
      </form>

      <form onSubmit={onChangeDirector} className="space-y-2.5 p-3.5 bg-sky-50/60 rounded-2xl border border-sky-100">
        <div className="flex items-center gap-1.5 text-xs font-bold text-primary-text-on-soft">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Asignar o Reemplazar Director de Grupo (RF-26: 1 grupo por docente)</span>
        </div>
        <Select
          label="Nuevo Director"
          value={newDirectorId}
          onChange={(e) => onNewDirectorIdChange(e.target.value)}
          options={[
            { value: '', label: 'Seleccionar docente...' },
            ...teachers.map((t) => ({
              value: t.id,
              label: `${t.firstName} ${t.lastName}${t.isGroupDirector ? ' (Director actual)' : ''}`,
            })),
          ]}
        />
        <Button type="submit" size="sm" variant="primary" isLoading={isSaving} disabled={!newDirectorId}>
          Actualizar Director
        </Button>
      </form>
    </div>
  );
};
