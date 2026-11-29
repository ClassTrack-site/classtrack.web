import React from 'react';
import { BottomSheet, Button, Input, Select } from '@/shared/components/ui';
import { AlertCircle } from 'lucide-react';
import type { UserItem } from '@/features/users';

export interface GroupFormState {
  name: string;
  grade: string;
  schoolYear: number;
  directorId: string;
}

interface CreateGroupSheetProps {
  isOpen: boolean;
  onClose: () => void;
  form: GroupFormState;
  onChange: React.Dispatch<React.SetStateAction<GroupFormState>>;
  teachers: UserItem[];
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const CreateGroupSheet: React.FC<CreateGroupSheetProps> = ({
  isOpen,
  onClose,
  form,
  onChange,
  teachers,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Crear Grupo Académico">
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Nombre del Grupo *"
            required
            placeholder="Ej: 9-A"
            value={form.name}
            onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
          />
          <Input
            label="Grado *"
            required
            placeholder="Ej: 9°"
            value={form.grade}
            onChange={(e) => onChange((f) => ({ ...f, grade: e.target.value }))}
          />
        </div>
        <Input
          label="Año Lectivo *"
          type="number"
          required
          value={String(form.schoolYear)}
          onChange={(e) => onChange((f) => ({ ...f, schoolYear: Number(e.target.value) }))}
        />
        <Select
          label="Director de Grupo *"
          required
          value={form.directorId}
          onChange={(e) => onChange((f) => ({ ...f, directorId: e.target.value }))}
          options={[
            { value: '', label: 'Seleccionar docente director...' },
            ...teachers.map((t) => ({
              value: t.id,
              label: `${t.firstName} ${t.lastName}${t.isGroupDirector ? ' (Ya dirige un grupo)' : ''}`,
            })),
          ]}
        />
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
            Crear Grupo
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
