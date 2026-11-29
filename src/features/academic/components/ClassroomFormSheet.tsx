import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import type { ClassroomItem } from '../interfaces/academic.types';

export interface ClassroomFormState {
  name: string;
  code: string;
  capacity: number;
}

interface ClassroomFormSheetProps {
  editingClassroom: ClassroomItem | 'new' | null;
  onClose: () => void;
  form: ClassroomFormState;
  onChange: React.Dispatch<React.SetStateAction<ClassroomFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const ClassroomFormSheet: React.FC<ClassroomFormSheetProps> = ({
  editingClassroom,
  onClose,
  form,
  onChange,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet
      isOpen={!!editingClassroom}
      onClose={onClose}
      title={editingClassroom === 'new' ? 'Nueva Aula' : 'Editar Aula'}
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Nombre del Aula *"
          required
          placeholder="Ej: Salón 201"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Código *"
            required
            placeholder="Ej: S-201"
            value={form.code}
            onChange={(e) => onChange((f) => ({ ...f, code: e.target.value }))}
          />
          <Input
            label="Capacidad (Aforo) *"
            type="number"
            min={1}
            required
            value={String(form.capacity)}
            onChange={(e) => onChange((f) => ({ ...f, capacity: Number(e.target.value) }))}
          />
        </div>
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
            {error}
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" className="flex-1" isLoading={isSubmitting}>
            Guardar Aula
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
