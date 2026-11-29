import React from 'react';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import type { SubjectItem } from '../interfaces/academic.types';

export interface SubjectFormState {
  name: string;
  code: string;
  description: string;
}

interface SubjectFormSheetProps {
  editingSubject: SubjectItem | 'new' | null;
  onClose: () => void;
  form: SubjectFormState;
  onChange: React.Dispatch<React.SetStateAction<SubjectFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  error: string | null;
}

export const SubjectFormSheet: React.FC<SubjectFormSheetProps> = ({
  editingSubject,
  onClose,
  form,
  onChange,
  onSubmit,
  isSubmitting,
  error,
}) => {
  return (
    <BottomSheet
      isOpen={!!editingSubject}
      onClose={onClose}
      title={editingSubject === 'new' ? 'Nueva Materia' : 'Editar Materia'}
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          label="Nombre *"
          required
          placeholder="Ej: Matemáticas"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
        />
        <Input
          label="Código *"
          required
          placeholder="Ej: MAT-09"
          value={form.code}
          onChange={(e) => onChange((f) => ({ ...f, code: e.target.value }))}
        />
        <Input
          label="Descripción (Opcional)"
          value={form.description}
          onChange={(e) => onChange((f) => ({ ...f, description: e.target.value }))}
        />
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
            Guardar Materia
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
};
